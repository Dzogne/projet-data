import React from 'react';
import Header from '../components/header';
import Footer from '../components/footer';

export default function connexion() {
    return (
        <div>
            <Header />
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
                <h1 className="text-4xl font-bold mb-6">Connexion</h1>
                <form className="bg-white p-8 rounded shadow-md w-full max-w-sm">
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email</label>
                        <input type="email" id="email" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" placeholder="Email" />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Mot de passe</label>
                        <input type="password" id="password" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" placeholder="Mot de passe" />
                    </div>
                    <div className="flex justify-between items-center">
                        <label className="flex items-center">
                            <input
                                type="checkbox"
                                name="rememberMe"
                                className="mr-2 h-4 w-4 text-purple-600 focus:ring-purple-500"
                            />
                            <span className="text-sm text-gray-600">Mémoriser</span>
                        </label>
                        <a href="#" className="text-sm text-sky-600 hover:text-purple-700">Mot de passe oublié ?</a>
                    </div>
                    <button type="submit" className="mt-2 bg-sky-800 cursor-pointer hover:bg-sky-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full">Se connecter</button>
                </form>
            </div>
            <Footer />
        </div>
    );
}