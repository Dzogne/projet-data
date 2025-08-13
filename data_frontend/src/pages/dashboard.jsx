export default function dashboard() {
    return (
        <div className="min-h-screen mt-5 ml-5 mr-10 mb-30">
            <main className="flex-1">
                <h1 className="text-2xl font-semibold text-gray-800 mb-5">Tableau de bord</h1>
                <div className="bg-white p-6 rounded-lg shadow-sm ">
                    <p>Bienvenue sur votre tableau de bord <i>SmartLoarn</i>!</p>
                </div>
                <div className="grid lg:grid-cols-4 gap-2 mt-10">
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <div className="flex items-center">
                            <h3 className="text-xl font-semibold">Evaluations aujourd'hui</h3>
                        </div>
                        <p className="text-gray-600">
                            Au sujet des rendez-vous, termes, textes libres, photos et fichiers.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <div className="flex items-center">
                            <h3 className="text-xl font-semibold">Temps moyen de traitement</h3>
                        </div>
                        <p className="text-gray-600">
                            Au sujet des rendez-vous, termes, textes libres, photos et fichiers.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <div className="flex items-center">
                            <h3 className="text-xl font-semibold">Demandes ce mois ci</h3>
                        </div>
                        <p className="text-gray-600">
                            Au sujet des rendez-vous, termes, textes libres, photos et fichiers.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <div className="flex items-center">
                            <h3 className="text-xl font-semibold">Taux d'eligibilite Moyens</h3>
                        </div>
                        <p className="text-gray-600">
                            Au sujet des rendez-vous, termes, textes libres, photos et fichiers.
                        </p>
                    </div>
                </div>
                <div className="mt-5">
                    <h1 className="text-2xl font-semibold py-3">Dernieres evaluations</h1>
                    <table>
                        <thead>
                            <tr>
                                <th className="">Nom du client</th>
                                <th className="px-15">Score d'eligibilite</th>
                                <th className="px-15">Resultat</th>
                                <th className="px-15">Date</th>
                            </tr>
                        </thead>
                        <tr className="border-b">
                        </tr>
                        <tr className="border-b">

                        </tr>
                    </table>
                </div>
            </main>
        </div>
    )
}