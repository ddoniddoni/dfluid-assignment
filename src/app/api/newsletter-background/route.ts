import { fetchRandomPhoto, readBackgroundPhoto, saveBackgroundPhoto } from "@/features/newsletter";

export async function POST() {
  const saved = await readBackgroundPhoto();
  if (saved) return Response.json(saved);

  const photo = await fetchRandomPhoto();
  if (!photo) return Response.json({ message: "Background photo unavailable" }, { status: 502 });

  await saveBackgroundPhoto(photo);
  return Response.json(photo);
}
