const container = document.querySelector('#variants')
const selectedSizes = new Set()
const colorInput = document.querySelector('#variant-color')
const variantMessage = document.querySelector('#variant-message')
document.querySelector('.size-buttons').addEventListener('click', event => {
 const button = event.target.closest('.size-choice'); if (!button) return
 const size = button.dataset.size; if (selectedSizes.has(size)) selectedSizes.delete(size); else selectedSizes.add(size)
 button.setAttribute('aria-pressed', String(selectedSizes.has(size)))
})
function addVariants() {
 const color = colorInput.value.trim()
 if (!selectedSizes.size || !color) { variantMessage.textContent = 'Select at least one size and enter a colour.'; return false }
 const existing = new Set([...container.children].map(row => JSON.stringify([row.querySelector('.size').value.toLowerCase(), row.querySelector('.variant-color-value').value.toLowerCase()])))
 const sizes = [...selectedSizes].sort((a,b) => Number(a)-Number(b))
 if (sizes.some(size => existing.has(JSON.stringify([size.toLowerCase(), color.toLowerCase()])))) { variantMessage.textContent = 'A selected size and colour combination already exists.'; return false }
 for (const size of sizes) {
  const row = document.createElement('div'); row.className = 'variant'
  for (const [caption, cls, value] of [['Size','size',size],['Colour','variant-color-value',color],['Pieces','quantity','1']]) {
   const label = document.createElement('label'); label.textContent = caption; const input = document.createElement('input'); input.className = cls; input.value = value
   if (cls === 'quantity') { input.type = 'number'; input.min = '0'; input.max = '2147483647'; input.required = true } else input.readOnly = true
   label.append(input); row.append(label)
  }
  const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'remove secondary'; remove.textContent = 'Remove'; row.append(remove); container.append(row)
 }
 selectedSizes.clear(); document.querySelectorAll('.size-choice').forEach(button => button.setAttribute('aria-pressed','false')); colorInput.value = ''; closeColors(colorInput); variantMessage.textContent = 'Sizes and colour added.'; return true
}
document.querySelector('#add-variant').addEventListener('click', addVariants)
container.addEventListener('click', event => { if(event.target.classList.contains('remove')) event.target.closest('.variant').remove() })
document.querySelector('#product-form').addEventListener('submit', event => {
 const files=event.currentTarget.elements.images.files
 if(files.length!==4 && !(event.currentTarget.dataset.edit==='true' && files.length===0)){event.preventDefault();alert('Select exactly four photos.');return}
 if ([...files].some(file => file.size > 10 * 1024 * 1024)) { event.preventDefault(); alert('Each photo must be no larger than 10 MB.'); return }
 if ((selectedSizes.size || colorInput.value.trim()) && !addVariants()) { event.preventDefault(); return }
 if (!container.children.length) { event.preventDefault(); variantMessage.textContent = 'Add at least one size and colour.'; return }
 document.querySelector('#variants-json').value=JSON.stringify([...container.children].map(row=>({size:row.querySelector('.size').value,color:row.querySelector('.variant-color-value').value,quantity:Number(row.querySelector('.quantity').value)})))
})

const fileInput = document.querySelector('#image-files')
const folderInput = document.querySelector('#image-folder')
const preview = document.querySelector('#image-preview')
const imageOrder = document.querySelector('#image-order')
let selectedImages = []
function renderPreviews() {
 preview.replaceChildren()
 imageOrder.value = selectedImages.length === 4 ? JSON.stringify(selectedImages.map(item => item.index)) : ''
 selectedImages.forEach((item, position) => {
  const card = document.createElement('div'); card.className = 'image-preview-card'
  const image = document.createElement('img'); image.src = item.url; image.alt = `Photo ${position + 1}: ${item.file.name}`
  const caption = document.createElement('p'); caption.textContent = `${position + 1}${position === 0 ? ' · Main image' : ''} — ${item.file.name}`
  const controls = document.createElement('div'); controls.className = 'image-preview-controls'
  for (const [label, offset] of [['Move earlier', -1], ['Move later', 1]]) {
   const button = document.createElement('button'); button.type = 'button'; button.className = 'secondary'; button.textContent = label
   button.disabled = position + offset < 0 || position + offset >= selectedImages.length
   button.setAttribute('aria-label', `${label}: ${item.file.name}`)
   button.addEventListener('click', () => { const target = position + offset; [selectedImages[position], selectedImages[target]] = [selectedImages[target], selectedImages[position]]; renderPreviews() })
   controls.append(button)
  }
  card.append(image, caption, controls); preview.append(card)
 })
}
for (const input of [fileInput, folderInput]) input.addEventListener('change', () => {
 const other = input === fileInput ? folderInput : fileInput
 other.value = ''; other.removeAttribute('name'); input.name = 'images'
 selectedImages.forEach(item => URL.revokeObjectURL(item.url))
 selectedImages = Array.from(input.files, (file, index) => ({file, index, url: URL.createObjectURL(file)}))
 renderPreviews()
})

const colorGroups = [
 ['White', [['White','#ffffff'], ['Pure white','#ffffff'], ['Off-white','#f5f3ed'], ['Cream','#fffdd0']]],
 ['Black', [['Black','#000000'], ['Jet black','#0a0a0a'], ['Charcoal','#36454f']]],
 ['Grey', [['Grey','#808080'], ['Light grey','#d3d3d3'], ['Dark grey','#555555']]],
 ['Red', [['Red','#d22020'], ['Bright red','#ff0000'], ['Maroon','#800000']]],
 ['Blue', [['Blue','#0057b8'], ['Sky blue','#87ceeb'], ['Royal blue','#4169e1'], ['Navy blue','#000080']]],
 ['Green', [['Green','#008000'], ['Mint green','#98ff98'], ['Light green','#90ee90'], ['Dark green','#006400']]],
 ['Yellow', [['Yellow','#ffdf00'], ['Bright yellow','#ffff00'], ['Mustard','#d4a017']]],
 ['Orange', [['Orange','#ed7900'], ['Bright orange','#ff8c00'], ['Peach','#ffcba4']]],
 ['Pink', [['Pink','#ff9fba'], ['Baby pink','#f4c2c2'], ['Bright pink','#ff1493']]],
 ['Purple', [['Purple','#800080'], ['Lavender','#b57edc'], ['Violet','#8f00ff']]],
 ['Brown', [['Brown','#8b4513'], ['Light brown','#b5651d'], ['Dark brown','#5c4033']]],
 ['Beige', [['Beige','#f5f5dc'], ['Sand','#c2b280'], ['Tan','#d2b48c']]],
 ['Multicolour', [['Multicolour',null]]],
]
let colorListId = 0
function closeColors(input) {
 input.parentElement.querySelector('.color-options')?.remove()
 input.setAttribute('aria-expanded', 'false')
 input.removeAttribute('aria-activedescendant')
 input.removeAttribute('aria-controls')
}
function showColors(input) {
 closeColors(input)
 const term = input.value.trim().toLowerCase()
 const matches = colorGroups.flatMap(([group, shades]) => shades.filter(([name]) => name.toLowerCase().includes(term) || group.toLowerCase().includes(term)))
 if (!matches.length) return
 const list = document.createElement('div'); list.className = 'color-options'; list.id = `color-options-${++colorListId}`; list.setAttribute('role', 'listbox')
 input.setAttribute('aria-controls', list.id); input.setAttribute('aria-expanded', 'true')
 matches.forEach(([name, color], index) => {
  const option = document.createElement('button'); option.type = 'button'; option.className = 'color-option'; option.id = `${list.id}-${index}`; option.setAttribute('role', 'option'); option.setAttribute('aria-selected', 'false')
  const swatch = document.createElement('span'); swatch.className = color ? 'color-swatch' : 'color-swatch color-swatch-multi'; if (color) swatch.style.backgroundColor = color
  swatch.setAttribute('aria-hidden','true'); const label = document.createElement('span'); label.textContent = name; option.append(swatch,label)
  option.addEventListener('mousedown', event => event.preventDefault())
  option.addEventListener('click', () => { input.value = name; closeColors(input); input.focus() })
  list.append(option)
 })
 input.parentElement.append(list)
}
document.addEventListener('input', event => { if (event.target.classList.contains('color')) showColors(event.target) })
document.addEventListener('focusout', event => { if (event.target.classList.contains('color')) setTimeout(() => { if (!event.target.parentElement.contains(document.activeElement)) closeColors(event.target) }, 0) })
document.addEventListener('keydown', event => {
 const input = event.target; if (!input.classList.contains('color')) return
 let list = input.parentElement.querySelector('.color-options')
 if (event.key === 'Escape') { closeColors(input); return }
 if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
  event.preventDefault(); if (!list) { showColors(input); list = input.parentElement.querySelector('.color-options') }
  if (!list) return; const options = [...list.querySelectorAll('[role="option"]')]; const current = options.findIndex(option => option.id === input.getAttribute('aria-activedescendant')); const next = current < 0 ? (event.key === 'ArrowDown' ? 0 : options.length - 1) : (current + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length
  options.forEach((option, i) => option.setAttribute('aria-selected', String(i === next))); input.setAttribute('aria-activedescendant', options[next].id); options[next].scrollIntoView({block:'nearest'})
 } else if (event.key === 'Enter' && list) { const active = list.querySelector('[aria-selected="true"]'); if (active) { event.preventDefault(); active.click() } }
})
