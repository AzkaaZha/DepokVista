import Fuse from 'fuse.js';
import { MapPin } from 'lucide-react';
import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';

import CampusFilter from '../components/CampusFilter';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import UMKMCard from '../components/UMKMCard';
import { getEnvironments, getCategories, wisataData } from '../data/wisata';
import { getNearestUmkm } from '../utils/helpers';

const APP_NAME = 'DepokVista';
const HERO_TITLE = 'Jelajah Wisata Sekitar Depok';
const HERO_DESC =
	'Direktori wisata yang membantu kamu menemukan taman kota, spot alam, tempat keluarga, hingga hidden gem di Depok—lengkap dengan kategori, area, dan jarak dari lokasimu.';

const Home = () => {
	const [searchQuery, setSearchQuery] = useState('');
	const deferredQuery = useDeferredValue(searchQuery);

	const [selectedCategory, setSelectedCategory] = useState('Semua');
	const [selectedCampus, setSelectedCampus] = useState('Semua'); // "campus" = Area/Kawasan
	const [userLocation, setUserLocation] = useState(null);
	const [locationPermission, setLocationPermission] = useState('prompt');

	const categories = useMemo(() => getCategories(), []);
	const campuses = useMemo(() => getEnvironments(), []);

	// Request user location (hemat & cepat)
	useEffect(() => {
		if (!('geolocation' in navigator)) return;

		navigator.geolocation.getCurrentPosition(
			(position) => {
				setUserLocation({
					lat: position.coords.latitude,
					lng: position.coords.longitude,
				});
				setLocationPermission('granted');
			},
			(error) => {
				console.log('Location permission denied', error);
				setLocationPermission('denied');
			},
			{
				enableHighAccuracy: false,
				timeout: 8000,
				maximumAge: 60_000,
			}
		);
	}, []);

	// Filter by area
	const filteredByCampus = useMemo(() => {
		if (selectedCampus === 'Semua') return wisataData;
		return wisataData.filter((place) => place.campus === selectedCampus);
	}, [selectedCampus]);

	// Filter by category
	const filteredByCategory = useMemo(() => {
		if (selectedCategory === 'Semua') return filteredByCampus;
		return filteredByCampus.filter(
			(place) => place.category === selectedCategory
		);
	}, [selectedCategory, filteredByCampus]);

	// Search: ringan dulu (includes), fuzzy pakai Fuse hanya kalau query >= 2
	const searchResults = useMemo(() => {
		const q = (deferredQuery || '').trim().toLowerCase();
		if (!q) return filteredByCategory;

		// query pendek -> simple search biar ringan
		if (q.length < 2) {
			return filteredByCategory.filter((place) => {
				const name = (place.name || '').toLowerCase();
				const desc = (place.description || '').toLowerCase();
				const cat = (place.category || '').toLowerCase();
				const slogan = (place.slogan || '').toLowerCase();
				const address = (place.address || '').toLowerCase();
				return (
					name.includes(q) ||
					desc.includes(q) ||
					cat.includes(q) ||
					slogan.includes(q) ||
					address.includes(q)
				);
			});
		}

		// query >= 2 -> Fuse (fuzzy)
		const fuse = new Fuse(filteredByCategory, {
			keys: ['name', 'description', 'category', 'slogan', 'address'],
			threshold: 0.32,
			ignoreLocation: true,
			minMatchCharLength: 2,
		});

		return fuse.search(q).map((r) => r.item);
	}, [deferredQuery, filteredByCategory]);

	// Nearest wisata
	const nearestWisata = useMemo(() => {
		if (!userLocation) return [];
		const nearest = getNearestUmkm(
			wisataData,
			userLocation.lat,
			userLocation.lng
		);
		return nearest.slice(0, 3);
	}, [userLocation]);

	const isDefaultView =
		!searchQuery &&
		selectedCategory === 'Semua' &&
		selectedCampus === 'Semua';

	const resetFilters = () => {
		setSearchQuery('');
		setSelectedCategory('Semua');
		setSelectedCampus('Semua');
	};

	return (
		<>
			<div className="container mx-auto px-4 py-8 relative z-10 overflow-visible">
				{/* Hero Section (tanpa animasi) */}
				<div className="text-center mb-12 relative overflow-visible">
					<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 backdrop-blur mb-6">
						<span className="text-sm font-semibold text-custom-primary dark:text-custom-accent">
							{APP_NAME}
						</span>
						<span className="text-xs text-gray-500 dark:text-gray-400">
							• Direktori Wisata Depok
						</span>
					</div>

					<h1 className="text-4xl md:text-5xl font-bold text-custom-primary dark:text-custom-accent mb-4 relative z-10">
						{HERO_TITLE}
					</h1>
					<p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto relative z-10">
						{HERO_DESC}
					</p>
				</div>

				{/* Search Bar */}
				<div className="mb-8 relative z-10">
					<SearchBar
						searchQuery={searchQuery}
						setSearchQuery={setSearchQuery}
					/>
				</div>

				{/* Filter Section */}
				<div className="relative mb-12 overflow-visible">
					<div className="mb-8 relative z-10">
						<h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4 text-center relative z-10">
							Filter Berdasarkan Area
						</h3>
						<CampusFilter
							campuses={campuses}
							selectedCampus={selectedCampus}
							setSelectedCampus={setSelectedCampus}
						/>
					</div>

					<div className="relative z-10">
						<h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4 text-center relative z-10">
							Filter Berdasarkan Kategori
						</h3>
						<CategoryFilter
							categories={categories}
							selectedCategory={selectedCategory}
							setSelectedCategory={setSelectedCategory}
						/>
					</div>
				</div>

				{/* Nearest Wisata Section */}
				{locationPermission === 'granted' &&
					nearestWisata.length > 0 &&
					isDefaultView && (
						<div className="mb-12">
							<div className="card bg-custom-accent dark:bg-custom-accent text-custom-primary rounded-2xl p-6 mb-6 cursor-default">
								<div className="flex items-center space-x-3 mb-4">
									<MapPin className="w-6 h-6 text-custom-primary" />
									<h2 className="text-2xl font-bold text-custom-primary">
										Wisata Terdekat dari Lokasimu
									</h2>
								</div>
								<p className="text-custom-primary dark:text-custom-primary opacity-80">
									Rekomendasi spot wisata terdekat berdasarkan posisimu saat ini.
								</p>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
								{nearestWisata.map((place) => (
									<UMKMCard
										key={place.id}
										umkm={place}
										showDistance={true}
									/>
								))}
							</div>

							<div className="border-t-2 border-gray-300 dark:border-gray-700 my-12"></div>
						</div>
					)}

				{/* All Wisata Section */}
				<div>
					<h2 className="text-3xl font-bold text-custom-primary dark:text-custom-accent mb-6">
						{searchQuery
							? `Hasil Pencarian (${searchResults.length})`
							: selectedCampus !== 'Semua' && selectedCategory !== 'Semua'
							? `Wisata ${selectedCampus} - ${selectedCategory} (${searchResults.length})`
							: selectedCampus !== 'Semua'
							? `Wisata Area ${selectedCampus} (${searchResults.length})`
							: selectedCategory !== 'Semua'
							? `Wisata Kategori ${selectedCategory} (${searchResults.length})`
							: `Semua Wisata (${searchResults.length})`}
					</h2>

					{searchResults.length === 0 ? (
						<div className="text-center py-20">
							<p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
								Tidak ada tempat wisata yang ditemukan
							</p>
							<button
								onClick={resetFilters}
								className="btn-primary">
								Reset Pencarian
							</button>
						</div>
					) : (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{searchResults.map((place) => (
								<UMKMCard
									key={place.id}
									umkm={place}
								/>
							))}
						</div>
					)}
				</div>

				{/* Stats Section (tanpa animasi) */}
				<div className="mt-16 card bg-gradient-to-r from-custom-primary to-blue-600 dark:from-gray-800 dark:to-gray-900 text-white rounded-2xl p-8 cursor-default">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
						<div>
							<h3 className="text-4xl font-bold text-custom-accent mb-2">
								{wisataData.length}+
							</h3>
							<p className="text-gray-200">Tempat Wisata Terdaftar</p>
						</div>
						<div>
							<h3 className="text-4xl font-bold text-custom-accent mb-2">
								{Math.max(categories.length - 1, 0)}
							</h3>
							<p className="text-gray-200">Kategori</p>
						</div>
						<div>
							<h3 className="text-4xl font-bold text-custom-accent mb-2">
								100%
							</h3>
							<p className="text-gray-200">Gratis & Mudah Dipakai</p>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default Home;
