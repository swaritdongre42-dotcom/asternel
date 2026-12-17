export default function useProjectMedia(media) {
  const shots = (media?.screenshots || []).map((shot) => ({
    ...shot,
    src: `${media.dir}${shot.file}`
  }));

  return {
    featured: shots.find((shot) => shot.featured) || null,
    gallery: shots.filter((shot) => !shot.featured)
  };
}
