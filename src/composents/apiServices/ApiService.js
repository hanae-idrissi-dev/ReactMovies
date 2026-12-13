const API_URL = "https://ghibliapi.vercel.app/films";

 async function getMovies() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Erreur de chargement des films");
        }

        const data = await response.json();

        return data;

    } catch (error) {

        console.error("Erreur API :", error);
        throw error;

    }

}
export default getMovies;