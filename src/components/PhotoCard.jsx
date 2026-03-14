export default function PhotoCard({ photo, favourites, dispatch }) {

  const isFav = favourites.find((p) => p.id === photo.id);

  const toggleFav = () => {
    dispatch({
      type: "TOGGLE_FAV",
      payload: photo,
    });

    const updated = isFav
      ? favourites.filter((p) => p.id !== photo.id)
      : [...favourites, photo];

    localStorage.setItem("favourites", JSON.stringify(updated));
  };

  return (
    <div className="border rounded p-2 shadow">

      <img
        src={photo.download_url}
        className="w-full h-40 object-cover"
      />

      <div className="flex justify-between mt-2">
        <p className="text-sm">{photo.author}</p>

        <button onClick={toggleFav}>
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>

    </div>
  );
}