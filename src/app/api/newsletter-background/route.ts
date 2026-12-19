import { fetchRandomPhoto, readBackgroundPhoto, saveBackgroundPhoto } from "@/features/newsletter";

/** 이 브라우저의 배경 사진을 정한다. 이미 정해져 있으면 그 사진을 그대로 돌려준다. */
export async function POST() {
  const saved = await readBackgroundPhoto();
  if (saved) return Response.json(saved);

  const photo = await fetchRandomPhoto();
  if (!photo) return Response.json({ message: "Background photo unavailable" }, { status: 502 });

  await saveBackgroundPhoto(photo);
  return Response.json(photo);
}
