export function imageUrl(name: string) {
  return `${import.meta.env.BASE_URL}images/${name}.webp`
}

export function imageSet(name: string, widths: number[]) {
  return widths.map(width => `${imageUrl(name + '-' + width)} ${width}w`).join(', ')
}
