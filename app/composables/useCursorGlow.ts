export const useCursorGlow = () => {
  const cursorX = ref(0)
  const cursorY = ref(0)
  const isMoving = ref(false)
  let timer: ReturnType<typeof setTimeout>

  const onMouseMove = (e: MouseEvent) => {
    cursorX.value = e.clientX
    cursorY.value = e.clientY
    isMoving.value = true
    clearTimeout(timer)
    timer = setTimeout(() => {
      isMoving.value = false
    }, 200)
  }

  onMounted(() => {
    window.addEventListener('mousemove', onMouseMove, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('mousemove', onMouseMove)
    clearTimeout(timer)
  })

  return { cursorX, cursorY, isMoving }
}
