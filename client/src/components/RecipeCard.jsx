export default function RecipeCard({ recipe }) {
    // recipe: { id, title, imageUrl, matchCount, total }
    return (
        <div className="border rounded shadow-sm overflow-hidden">
            {recipe.imageUrl && (
                <img src={recipe.imageUrl} alt={recipe.title}
                    className="w-full h-40 object-cover" />
            )}
            <div className="p-3">
                <h3 className="font-semibold text-lg">{recipe.title}</h3>
                {'matchCount' in recipe && (
                    <p className="text-sm text-gray-600">
                        {recipe.matchCount} of {recipe.total} ingredients match
                    </p>
                )}
                {/* Later: button to save favorite, view details, etc. */}
            </div>
        </div>
    );
}
