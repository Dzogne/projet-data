import Header from '../components/header';
import Footer from '../components/footer';

export default function evaluation() {
    return (
        <div className='bg-gray-100 '>
            <Header />
            <h1 className="text-2xl font-bold text-center mt-5">Remplissez ce formulaire avec les informationds du debiteur</h1>
            <div className="flex flex-col items-center justify-center mt-5 mb-20">
                {/* <form className="bg-white p-8 rounded shadow-md w-full max-w-sm">
                    <h1 className='font-bold mb-2 text-xl'>Formulaire de demande de pret</h1>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">1.Prenom</label>
                        <input type="name" id="name" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required placeholder="Prenom" />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">2.Nom</label>
                        <input type="email" id="email" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required placeholder="Nom" />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">3.Entreprise</label>
                        <input type="email" id="email" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required placeholder="Entreprise" />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">4.Position</label>
                        <input type="email" id="email" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" placeholder="Position" />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">5.Ville</label>
                        <input type="email" id="email" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" placeholder="Ville" />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">6.Email Professionnel</label>
                        <input type="email" id="email" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required placeholder="Email Professionnel" />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">7.Numero de telephone</label>
                        <input type="email" id="email" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" placeholder="Numero de telephone" />
                    </div>
                    <button type="submit" className="mt-2 bg-sky-800 cursor-pointer hover:bg-sky-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full">Valider</button>
                </form> */}
                <form action="/api/evaluer" method="POST" className="bg-white p-8 rounded shadow-md w-full max-w-sm">
                    <h1 className='font-bold mb-2 text-xl'>Formulaire de demande de pret</h1>
                    <label className="block text-gray-700 text-sm font-bold mb-2">1.Nom:
                        <input type="text" name="nom" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required placeholder /></label><br />
                    <label className="block text-gray-700 text-sm font-bold mb-2">2.Prénom:
                        <input type="text" name="prenom" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required placeholder /></label><br />
                    <label className="block text-gray-700 text-sm font-bold mb-2">3.Date de naissance:
                        <input type="date" name="dateNaissance" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required placeholder /></label><br />

                    <label className="block text-gray-700 text-sm font-bold mb-2">4.Sexe:
                        <select name="sexe" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required>
                            <option value="Male">Homme</option>
                            <option value="Female">Femme</option>
                        </select>
                    </label><br />

                    <label className="block text-gray-700 text-sm font-bold mb-2">5.Statut marital:
                        <select name="marie" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" >
                            <option value="Yes">Marié(e)</option>
                            <option value="No">Célibataire</option>
                        </select>
                    </label><br />

                    <label className="block text-gray-700 text-sm font-bold mb-2">6.Personnes à charge:
                        <select name="dependants" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                            <option value="0">0</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3+">3+</option>
                        </select>
                    </label><br />

                    <label className="block text-gray-700 text-sm font-bold mb-2">7.Niveau d'éducation:
                        <select name="niveauEducation" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                            <option value="Graduate">Diplômé(e)</option>
                            <option value="Not Graduate">Non diplômé(e)</option>
                        </select>
                    </label><br />

                    <label className="block text-gray-700 text-sm font-bold mb-2">8.Travailleur indépendant:
                        <select name="estIndependant" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                            <option value="Yes">Oui</option>
                            <option value="No">Non</option>
                        </select>
                    </label><br />

                    <label className="block text-gray-700 text-sm font-bold mb-2">9.Revenu principal (CFA):
                        <input type="number" name="revenuPrincipal" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required placeholder /></label><br />
                    <label className="block text-gray-700 text-sm font-bold mb-2">10.Revenu co-demandeur (CFA):
                        <input type="number" name="revenuCoapplicant" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required placeholder /></label><br />
                    <label className="block text-gray-700 text-sm font-bold mb-2">11.Montant du prêt demandé (CFA):
                        <input type="number" name="montantPret" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required placeholder /></label><br />
                    <label className="block text-gray-700 text-sm font-bold mb-2">12.Durée du prêt (en mois):
                        <input type="number" name="dureePret" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required placeholder /></label><br />

                    <label className="block text-gray-700 text-sm font-bold mb-2">13.Historique de crédit:
                        <select name="historiqueCredit" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                            <option value="1.0">Bon</option>
                            <option value="0.0">Mauvais</option>
                        </select>
                    </label><br />
                    <button type="submit" className="mt-2 bg-sky-800 cursor-pointer hover:bg-sky-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full">Évaluer l’éligibilité</button>
                </form>

            </div>
            <Footer />
        </div>
    )
}