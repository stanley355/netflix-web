export const parseReleaseYear = (releaseDate: string) => {
  const release = releaseDate.split("-");
  if (release.length > 0) {
    return release[0]
  }

  return ""
}
