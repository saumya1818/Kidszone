require('dotenv').config()
const express = require('express')
const session = require('express-session')
const PgStore = require('connect-pg-simple')(session)
const { Pool } = require('pg')
const { PrismaClient } = require('@prisma/client')
const multer = require('multer')
const helmet = require('helmet')
const { rateLimit } = require('express-rate-limit')
const { randomBytes, randomUUID, timingSafeEqual } = require('node:crypto')
const cloudinary = require('./cloudinary')
const { verifyPassword } = require('./scripts/password.cjs')
const app = express()
const prisma = new PrismaClient()
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const secret = process.env.SESSION_SECRET
if (!secret || Buffer.byteLength(secret) < 32) throw new Error('SESSION_SECRET must contain at least 32 bytes.')
if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) throw new Error('Cloudinary environment variables are required.')
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1)
app.set('view engine', 'ejs')
app.use(helmet({ contentSecurityPolicy: { directives: { imgSrc: ["'self'", 'data:', 'blob:', 'https://res.cloudinary.com'] } } }))
app.use('/admin/assets', express.static('admin-assets'))
app.use(express.urlencoded({ extended: false, limit: '32kb' }))
app.use(session({ name:'kidszone.sid', secret, resave:false, saveUninitialized:false, store:new PgStore({pool, tableName:'admin_sessions', createTableIfMissing:false}), cookie:{httpOnly:true, sameSite:'lax', secure:process.env.NODE_ENV === 'production', maxAge:8*60*60*1000} }))
app.use((req,res,next)=>{ res.set('Cache-Control','no-store'); if (!req.session.csrf) req.session.csrf=randomBytes(32).toString('hex'); res.locals.csrf=req.session.csrf; next() })
function csrf(req,res,next) { const token = String(req.body?._csrf || ''); const expected=String(req.session.csrf || ''); if (!/^[0-9a-f]{64}$/.test(token) || !/^[0-9a-f]{64}$/.test(expected) || !timingSafeEqual(Buffer.from(token),Buffer.from(expected))) return res.status(403).send('Invalid form token. Refresh and try again.'); next() }
function admin(req,res,next) { if (!req.session.adminId) return res.redirect('/admin/login'); next() }
const loginLimiter=rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:'draft-7',legacyHeaders:false})
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:10*1024*1024,files:4,fields:30,fieldSize:16384}})
app.get('/',(req,res)=>res.redirect('/admin/products'))
app.get('/admin/login',(req,res)=>res.render('login',{error:null}))
app.post('/admin/login',loginLimiter,csrf,async(req,res,next)=>{ try { const user=await prisma.admin.findUnique({where:{username:String(req.body.username || '').trim()}}); if (!user || !(await verifyPassword(String(req.body.password || ''),user.passwordHash))) return res.status(401).render('login',{error:'Invalid username or password.'}); req.session.regenerate(err=>{if(err)return next(err); req.session.adminId=user.id; req.session.csrf=randomBytes(32).toString('hex'); req.session.save(err2=>err2?next(err2):res.redirect('/admin/products'))}) } catch(err){next(err)} })
app.post('/admin/logout',admin,csrf,(req,res,next)=>req.session.destroy(err=>err?next(err):res.clearCookie('kidszone.sid').redirect('/admin/login')))
app.get('/admin/products',admin,async(req,res,next)=>{try{const query=typeof req.query.q==='string'?req.query.q.trim().slice(0,100):'';const products=await prisma.product.findMany({where:query?{sku:{contains:query,mode:'insensitive'}}:{},orderBy:{createdAt:'desc'},include:{images:{where:{position:0}},variants:true}});res.render('products',{products,query})}catch(err){next(err)}})
app.get('/admin/products/new',admin,(req,res)=>res.render('product-form',{error:null,product:null}))
app.get('/admin/products/:id/edit',admin,async(req,res,next)=>{try{const product=await prisma.product.findUnique({where:{id:req.params.id},include:{images:{orderBy:{position:'asc'}},variants:true}});if(!product)return res.status(404).send('Product not found.');res.render('product-form',{error:null,product})}catch(err){next(err)}})
function validPrice(value) { if (!/^\d{1,7}(\.\d{1,2})?$/.test(value)) return null; const [whole, fraction=''] = value.split('.'); const result=Number(whole)*100+Number(fraction.padEnd(2,'0')); return Number.isSafeInteger(result)&&result<=2147483647?result:null }
async function cleanup(publicIds) { const failed=[]; for (const publicId of publicIds) {try { const result=await cloudinary.uploader.destroy(publicId,{resource_type:'image',invalidate:true}); if (!['ok','not found'].includes(result.result)) failed.push(publicId) } catch {failed.push(publicId)} } if(failed.length) console.error('Cloudinary cleanup requires retry for public IDs:',failed.join(', ')) }
async function saveProduct(req,res) {
 const ids=[]; let committed=false; let product=null; let oldIds=[]
 const renderError=async(message,status=400)=>{ if(req.params.id) product=await prisma.product.findUnique({where:{id:req.params.id},include:{images:{orderBy:{position:'asc'}},variants:true}}); return res.status(status).render('product-form',{error:message,product}) }
 try {
  if(req.params.id) { product=await prisma.product.findUnique({where:{id:req.params.id},include:{images:{orderBy:{position:'asc'}},variants:true}}); if(!product)return res.status(404).send('Product not found.'); oldIds=product.images.map(image=>image.publicId) }
  const {fileTypeFromBuffer}=await import('file-type')
  const {name,description,collection,category,price,variants,productType}=req.body
  const paise=validPrice(String(price||'')); let rows
  try { rows=JSON.parse(variants || '[]') } catch { rows=null }
  if (!name?.trim() || name.length > 200 || !description?.trim() || description.length > 10000 || !['boys','girls'].includes(collection) || !['party','ethnic','casuals','shirts','pants','tshirts','co-ords'].includes(category) || paise===null || !Array.isArray(rows) || rows.length===0 || rows.length>100 || (product ? ![0,4].includes(req.files.length) || (req.files.length===0 && product.images.length!==4) : req.files.length!==4)) return renderError('Complete all required fields, add at least one stock variant, and provide exactly four images.')
  const keys=new Set()
  for (const row of rows) { if(!row || typeof row !== 'object' || typeof row.size!=='string'||typeof row.color!=='string'||!row.size.trim()||!row.color.trim()||!Number.isSafeInteger(row.quantity)||row.quantity<0||row.quantity>2147483647) return renderError('Enter a size, color, and non-negative whole quantity for every variant.'); row.size=row.size.trim();row.color=row.color.trim();const key=JSON.stringify([row.size,row.color]);if(keys.has(key))return renderError('Each size and color combination must be unique.');keys.add(key) }
  const prefix=product ? null : [collection, category, String(productType || '').trim(), rows[0].color].map(value=>value[0]?.toUpperCase()).join('')
  if (!product && !/^[A-Z]{4}$/.test(prefix)) return renderError('Enter a product type and colour beginning with a letter A–Z.')
  if (req.files.length && req.body.imageOrder) { let order; try { order=JSON.parse(req.body.imageOrder) } catch { return renderError('Invalid image order. Please reselect your photos.') } if (!Array.isArray(order) || order.length!==4 || !order.every(i=>Number.isInteger(i) && i>=0 && i<4) || new Set(order).size!==4) return renderError('Invalid image order. Please reselect your photos.'); req.files=order.map(i=>req.files[i]) }
  for(const file of req.files) { const type=await fileTypeFromBuffer(file.buffer); if(!type || !['image/jpeg','image/png','image/webp'].includes(type.mime)) return renderError('Images must be JPEG, PNG, or WebP files.') }
  const id=product?.id || randomUUID()
  for (const file of req.files) { const result=await new Promise((resolve,reject)=>{const stream=cloudinary.uploader.upload_stream({resource_type:'image',asset_folder:`kidszone/products/${id}`},(err,value)=>err?reject(err):resolve(value));stream.end(file.buffer)}); ids.push(result.public_id); file.cloudinary=result }
  const fields={name:name.trim(),description:description.trim(),collection,category,pricePaise:paise,isActive:req.body.isActive==='on',productType:productType?.trim()||null}
  const imageRows=req.files.map((file,position)=>({url:file.cloudinary.secure_url,publicId:file.cloudinary.public_id,position}))
  const variantRows=rows.map(({size,color,quantity})=>({size,color,quantity}))
  if(product) {
   await prisma.$transaction(async tx=>{await tx.productVariant.deleteMany({where:{productId:id}}); if(imageRows.length)await tx.productImage.deleteMany({where:{productId:id}});await tx.product.update({where:{id},data:{...fields,variants:{create:variantRows},...(imageRows.length?{images:{create:imageRows}}:{})}})})
  } else await prisma.$transaction(async tx=>{
   const [counter]=await tx.$queryRaw`INSERT INTO product_code_counters (prefix, last_value) VALUES (${prefix}, 1) ON CONFLICT (prefix) DO UPDATE SET last_value = product_code_counters.last_value + 1 RETURNING last_value`
   await tx.product.create({data:{id,sku:`${prefix}${counter.last_value}`,...fields,images:{create:imageRows},variants:{create:variantRows}}})
  })
  committed=true; if(product && req.files.length) await cleanup(oldIds); res.redirect('/admin/products')
 } catch(err) { if(err.code==='P2002') return renderError('A product code or variant already exists. Please try again.'); console.error('Product upload failed:',err.code || err.name); return renderError('Could not save the product. Please try again.',500) } finally { if(!committed && ids.length) await cleanup(ids) }
}
const parseImages=(req,res,next)=>upload.array('images',4)(req,res,err=>err?res.status(400).send('Upload at most four images of up to 10 MB each.'):next())
app.post('/admin/products',admin,parseImages,csrf,saveProduct)
app.post('/admin/products/:id',admin,parseImages,csrf,saveProduct)
app.use((err,req,res,next)=>{console.error('Request failed:',err.code || err.name);res.status(500).send('Something went wrong. Please try again.')})
const port=Number(process.env.PORT || 3000)
if (require.main===module) app.listen(port,()=>console.log(`Admin dashboard listening on port ${port}`))
module.exports=app
