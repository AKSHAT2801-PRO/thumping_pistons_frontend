import BikeArt from './BikeArt'

/* Any photo saved as src/assets/bikes/<bike-id>.png (or jpg, jpeg, webp) replaces the drawing. */
const files = import.meta.glob('../assets/bikes/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' })
const photos = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]))

export default function BikeImage({ bike, flip }) {
  const photo = photos[bike.id]
  if (!photo) return <BikeArt bike={bike} flip={flip} />
  return <img className="bike-photo" src={photo} alt={`${bike.brand} ${bike.name}`} loading="lazy" style={flip ? { transform: 'scaleX(-1)' } : undefined} />
}
