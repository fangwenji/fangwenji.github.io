(() => {
  const section = document.querySelector('#publication')
  const filters = section.querySelector('.filters')
  const buttons = filters.querySelectorAll('[data-year]')
  const groups = section.querySelectorAll('[data-group]')
  filters.hidden = false
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const year = button.dataset.year
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button))
      for (const group of groups) group.hidden = year !== 'All' && group.dataset.group !== year
    })
  }

  const viewer = section.querySelector('#viewer')
  if (!viewer.showModal) return
  for (const figure of section.querySelectorAll('.thumb')) {
    figure.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      viewer.querySelector('img').src = figure.href
      viewer.querySelector('p').textContent = figure.querySelector('img').alt
      viewer.showModal()
    })
  }
  viewer.addEventListener('click', event => {
    const box = viewer.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) viewer.close()
  })
})()
