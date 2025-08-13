import Header from '../components/header';
import Footer from '../components/footer';

export default function resultats() {
    return (
        <div >
            <Header />
            <div className='min-h-screen'>
                <h1 className='text-center font-bold text-xl'>Analyse du client</h1>
                <div className='grid md:grid-cols-2 lg:grid-cols-2 gap-50 mt-10 px-10'>
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <h3 className="text-xl font-semibold">Resultat principal</h3>
                        </div>
                        <p className="text-gray-600">
                            Au sujet des rendez-vous, termes, textes libres, photos et fichiers.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <h3 className="text-xl font-semibold ">Score d'eligibilite</h3>
                        </div>
                        <p className="text-gray-600">
                            Au sujet des rendez-vous, termes, textes libres, photos et fichiers.
                        </p>
                    </div>
                </div>
                <div className='ml-10 mt-9'>
                    <h1 className='font-bold text-xl'> Resume des donnees du client</h1>
                    <div className='py-5'>
                        <table className='w-full'>
                            <thead>
                                <tr className='border-b'>
                                    <th className='text-left py-3'>Champ</th>
                                    <th className='text-left py-3'>Valeur</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className='border-b'>
                                    <td className='py-3'>Age</td>
                                    <td>34</td>
                                </tr>
                                <tr className='border-b'>
                                    <td className='py-3'>Revenu mensuel</td>
                                    <td>180 000FCFA</td>
                                </tr>
                                <tr className='border-b'>
                                    <td className='py-3'>Statut matrimonial</td>
                                    <td>Marie</td>
                                </tr>
                                <tr className='border-b'>
                                    <td className='py-3'>Type d'emploi</td>
                                    <td>CDI</td>
                                </tr>
                                <tr className='border-b'>
                                    <td className='py-3'>Duree du pret</td>
                                    <td>24 Mois</td>
                                </tr>
                                <tr className='border-b'>
                                    <td className='py-3'>Montant demande</td>
                                    <td>1 500 000 FCFA</td>
                                </tr>
                            </tbody>
                        </table>
                        {/* Bouton CTA */}
                        <a href="/dashboard">
                            <button className="mt-5 bg-sky-900 hover text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 cursor-pointer"
                            >
                                Telecharger le rapport PDF
                            </button>
                        </a>
                        <p className='text-center text-2xl mt-5 font-serif'>Decision genere par notre moteur IA n'oubliez pas de toujours Valider <br />
                            manuellement les cas limites.
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}