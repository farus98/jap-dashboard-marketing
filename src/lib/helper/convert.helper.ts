export function snakeToPascalWithSpaces(str: string) {
  return str
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function kebabToPascalWithSpaces(str: string) {
  return str
    .replace(/%26/g, '&')
    .replace(/%2C/g, ',')
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
