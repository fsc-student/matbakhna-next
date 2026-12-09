import { getRecipe } from "@/lib/data";

export async function GET(_request: Request, ctx: RouteContext<"/api/recipes/[id]">) {
  const { id } = await ctx.params;
  const recipe = await getRecipe(Number(id));
  if (!recipe) {
    return Response.json(
      { error: { code: "NOT_FOUND", message: "الوصفة مش موجودة", details: [] } },
      { status: 404 },
    );
  }
  return Response.json({ data: recipe });
}
