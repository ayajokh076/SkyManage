
import { useEffect, useState } from 'react'
import './App.css'
import Login from './Login'
import Avions from './Avions'
import Destinations from './Destinations'
import Reservations from './Reservations'
import Statistiques from './Statistiques'
import Parametres from './Parametres'

// Villes de départ
const cities = [
  'Casablanca',
  'Fès',
  'Rabat',
  'Marrakech',
  'Tanger',
  'Agadir',
  'Oujda'
]

// Destinations initiales
const initialDestinations = [
  {
    id: 1,
    city: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600'
  },
  {
    id: 2,
    city: 'Madrid',
    country: 'Spain',
    image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600'
  },
  {
    id: 3,
    city: 'Rome',
    country: 'Italy',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600'
  },
  {
    id: 4,
    city: 'Istanbul',
    country: 'Turkey',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600'
  },
  {
    id: 5,
    city: 'London',
    country: 'United Kingdom',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600'
  },
  {
    id: 6,
    city: 'Dubai',
    country: 'United Arab Emirates',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600'
  },
  {
    id: 7,
    city: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4de5d04a8?w=600'
  }
]

// Récupérer les destinations sauvegardées
function getSavedDestinations() {
  try {
    const saved = localStorage.getItem('skyManageDestinations')

    if (saved) {
      const destinations = JSON.parse(saved)

      const tokyoExists = destinations.some(
        destination => destination.city.toLowerCase() === 'tokyo'
      )

      if (!tokyoExists) {
        return [...destinations, initialDestinations[6]]
      }

      return destinations
    }

    return initialDestinations
  } catch {
    return initialDestinations
  }
}

// Liste initiale des avions
const initialPlanes = [
  {
    id: 1,
    registration: 'CN-RGA',
    model: 'Boeing 737',
    capacity: 180,
    status: 'Disponible'
  },
  {
    id: 2,
    registration: 'CN-RGV',
    model: 'Airbus A320',
    capacity: 150,
    status: 'En service'
  },
  {
    id: 3,
    registration: 'CN-RGX',
    model: 'Boeing 787',
    capacity: 250,
    status: 'Maintenance'
  }
]

// Récupérer les avions sauvegardés
function getSavedPlanes() {
  try {
    const saved = localStorage.getItem('skyManagePlanes')
    return saved ? JSON.parse(saved) : initialPlanes
  } catch {
    return initialPlanes
  }
}

// Statuts des vols
const statuses = [
  'Programmé',
  'En attente',
  'En cours',
  'Terminé',
  'Annulé'
]

// Vols initiaux
const initialFlights = [
  {
    number: 'AT204',
    departure: 'Casablanca',
    destination: 'Paris',
    date: '2026-12-20',
    time: '09:00',
    duration: 180,
    status: 'Programmé',
    planeRegistration: 'CN-RGA'
  },
  {
    number: 'AT305',
    departure: 'Fès',
    destination: 'Madrid',
    date: '2026-12-21',
    time: '11:00',
    duration: 120,
    status: 'Programmé',
    planeRegistration: 'CN-RGV'
  },
  {
    number: 'AT410',
    departure: 'Tanger',
    destination: 'Paris',
    date: '2026-12-22',
    time: '14:00',
    duration: 180,
    status: 'En attente',
    planeRegistration: 'CN-RGA'
  },
  {
    number: 'AT512',
    departure: 'Rabat',
    destination: 'Rome',
    date: '2026-12-23',
    time: '16:00',
    duration: 150,
    status: 'Programmé',
    planeRegistration: 'CN-RGV'
  }
]

// Récupérer les vols sauvegardés
function getSavedFlights() {
  try {
    const saved = localStorage.getItem('skyManageFlights')

    if (saved) {
      return JSON.parse(saved).map(flight => ({
        ...flight,
        planeRegistration: flight.planeRegistration || '',
        time: flight.time || '09:00',
        duration: Number(flight.duration) || 120
      }))
    }

    return initialFlights
  } catch {
    return initialFlights
  }
}

// Calculer l'heure de début et de fin d'un vol
function getFlightInterval(flight) {
  const start = new Date(
    `${flight.date}T${flight.time || '09:00'}:00`
  ).getTime()

  const duration = Number(flight.duration) || 120

  return {
    start,
    end: start + duration * 60 * 1000
  }
}

// Afficher la durée sous forme heures/minutes
function formatDuration(duration) {
  const hours = Math.floor(duration / 60)
  const minutes = duration % 60

  if (hours === 0) {
    return `${minutes} min`
  }

  if (minutes === 0) {
    return `${hours} h`
  }

  return `${hours} h ${minutes} min`
}

function App() {

  // Connexion
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem('skyManageLoggedIn') === 'true'
  )

  // Connexion réussie
  function handleLogin(nom, email) {
    localStorage.setItem('skyManageLoggedIn', 'true')
    localStorage.setItem('skyManageNom', nom)
    localStorage.setItem('skyManageEmail', email)

    setIsLoggedIn(true)
  }

  // Déconnexion
  function handleLogout() {
    const confirmed = window.confirm(
      'Voulez-vous vraiment vous déconnecter ?'
    )

    if (confirmed) {
      localStorage.removeItem('skyManageLoggedIn')
      setIsLoggedIn(false)
      setActivePage('dashboard')
    }
  }

  const [activePage, setActivePage] = useState('dashboard')

  const [flights, setFlights] = useState(getSavedFlights)
  const [planes, setPlanes] = useState(getSavedPlanes)
  const [destinations, setDestinations] = useState(getSavedDestinations)

  const [showModal, setShowModal] = useState(false)
  const [editingNumber, setEditingNumber] = useState(null)

  // Recherche et filtres
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterDestination, setFilterDestination] = useState('')

  // Formulaire
  const [formData, setFormData] = useState({
    number: '',
    departure: '',
    destination: '',
    date: '',
    time: '',
    duration: '120',
    status: 'Programmé',
    planeRegistration: ''
  })

  // Sauvegarder les vols
  useEffect(() => {
    localStorage.setItem('skyManageFlights', JSON.stringify(flights))
  }, [flights])

  // Sauvegarder les avions
  useEffect(() => {
    localStorage.setItem('skyManagePlanes', JSON.stringify(planes))
  }, [planes])

  // Sauvegarder les destinations
  useEffect(() => {
    localStorage.setItem(
      'skyManageDestinations',
      JSON.stringify(destinations)
    )
  }, [destinations])

  // Rafraîchir les avions depuis localStorage
  useEffect(() => {
    function refreshPlanes() {
      try {
        const saved = localStorage.getItem('skyManagePlanes')

        if (saved) {
          setPlanes(JSON.parse(saved))
        }
      } catch {
        // Garder les avions actuels
      }
    }

    window.addEventListener('focus', refreshPlanes)

    return () => {
      window.removeEventListener('focus', refreshPlanes)
    }
  }, [])

  // Réinitialiser le formulaire
  function resetForm() {
    setFormData({
      number: '',
      departure: '',
      destination: '',
      date: '',
      time: '',
      duration: '120',
      status: 'Programmé',
      planeRegistration: ''
    })

    setEditingNumber(null)
  }

  // Ouvrir le formulaire d'ajout
  function openAddModal() {
    resetForm()
    setShowModal(true)
  }

  // Ouvrir le formulaire de modification
  function openEditModal(flight) {
    setFormData({
      ...flight,
      planeRegistration: flight.planeRegistration || '',
      time: flight.time || '09:00',
      duration: String(flight.duration || 120)
    })

    setEditingNumber(flight.number)
    setShowModal(true)
  }

  // Fermer le formulaire
  function closeModal() {
    setShowModal(false)
    resetForm()
  }

  // Modifier les champs
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Ajouter ou modifier un vol
  function handleSubmit(e) {
    e.preventDefault()

    const cleanNumber = formData.number.trim().toUpperCase()
    const duration = Number(formData.duration)

    if (formData.departure === formData.destination) {
      alert('La ville de départ et la destination doivent être différentes !')
      return
    }

    if (!cleanNumber) {
      alert('Veuillez saisir un numéro de vol valide !')
      return
    }

    if (!formData.date) {
      alert('Veuillez choisir une date pour le vol !')
      return
    }

    const dateParts = formData.date.split('-').map(Number)

    if (dateParts.length !== 3) {
      alert('La date saisie est invalide !')
      return
    }

    const [year, month, day] = dateParts
    const checkedDate = new Date(year, month - 1, day)

    const validDate =
      checkedDate.getFullYear() === year &&
      checkedDate.getMonth() === month - 1 &&
      checkedDate.getDate() === day

    if (!validDate) {
      alert('Veuillez saisir une date valide !')
      return
    }

    if (!formData.time) {
      alert('Veuillez choisir une heure pour le vol !')
      return
    }

    const timePattern = /^([01]\d|2[0-3]):([0-5]\d)$/

    if (!timePattern.test(formData.time)) {
      alert('Veuillez saisir une heure valide !')
      return
    }

    if (
      !Number.isFinite(duration) ||
      !Number.isInteger(duration) ||
      duration < 1 ||
      duration > 1440
    ) {
      alert('La durée doit être comprise entre 1 et 1440 minutes !')
      return
    }

    const destinationExists = destinations.some(
      destination => destination.city === formData.destination
    )

    if (!destinationExists) {
      alert('Veuillez choisir une destination enregistrée !')
      return
    }

    const selectedPlane = planes.find(
      plane => plane.registration === formData.planeRegistration
    )

    if (!selectedPlane) {
      alert('Veuillez choisir un avion disponible !')
      return
    }

    if (selectedPlane.status === 'Maintenance') {
      alert('Cet avion est en maintenance. Choisissez un autre avion !')
      return
    }

    const exists = flights.some(flight =>
      flight.number.toLowerCase() === cleanNumber.toLowerCase() &&
      flight.number !== editingNumber
    )

    if (exists) {
      alert('Ce numéro de vol existe déjà !')
      return
    }

    const updatedFlight = {
      ...formData,
      number: cleanNumber,
      duration
    }

    if (updatedFlight.status !== 'Annulé') {
      const newInterval = getFlightInterval(updatedFlight)

      const conflict = flights.some(flight => {
        if (
          flight.planeRegistration !== formData.planeRegistration ||
          flight.status === 'Annulé' ||
          flight.number === editingNumber
        ) {
          return false
        }

        const existingInterval = getFlightInterval(flight)

        return (
          newInterval.start < existingInterval.end &&
          newInterval.end > existingInterval.start
        )
      })

      if (conflict) {
        alert(
          'Conflit de planning ! Cet avion est déjà affecté à un autre vol pendant cette période.'
        )
        return
      }
    }

    if (editingNumber !== null) {
      setFlights(currentFlights =>
        currentFlights.map(flight =>
          flight.number === editingNumber ? updatedFlight : flight
        )
      )

      alert('Le vol a été modifié avec succès !')
    } else {
      setFlights(currentFlights => [
        ...currentFlights,
        updatedFlight
      ])

      alert('Le vol a été ajouté avec succès !')
    }

    closeModal()
  }

  // Supprimer un vol
  function deleteFlight(number) {
    const confirmed = window.confirm(
      `Voulez-vous vraiment supprimer le vol ${number} ?`
    )

    if (confirmed) {
      setFlights(currentFlights =>
        currentFlights.filter(flight => flight.number !== number)
      )
    }
  }

  // Style des statuts
  function getStatusClass(status) {
    switch (status) {
      case 'Programmé':
        return 'active-status'
      case 'En attente':
        return 'pending-status'
      case 'En cours':
        return 'progress-status'
      case 'Terminé':
        return 'completed-status'
      case 'Annulé':
        return 'cancelled-status'
      default:
        return 'pending-status'
    }
  }

  const activeFlights = flights.filter(
    flight =>
      flight.status === 'Programmé' ||
      flight.status === 'En cours'
  ).length

  const destinationsCount = destinations.length

  // Recherche et filtres des vols
  const filteredFlights = flights.filter(flight => {
    const search = searchTerm.toLowerCase().trim()

    const matchesSearch =
      flight.number.toLowerCase().includes(search) ||
      flight.departure.toLowerCase().includes(search) ||
      flight.destination.toLowerCase().includes(search)

    const matchesStatus =
      filterStatus === '' || flight.status === filterStatus

    const matchesDestination =
      filterDestination === '' ||
      flight.destination === filterDestination

    return matchesSearch && matchesStatus && matchesDestination
  })

  const displayedFlights =
    activePage === 'dashboard'
      ? flights.slice(0, 3)
      : filteredFlights

  // Avions qui ne sont pas en maintenance
  const availablePlanes = planes.filter(
    plane => plane.status !== 'Maintenance'
  )

  // Réinitialiser les filtres
  function resetFilters() {
    setSearchTerm('')
    setFilterStatus('')
    setFilterDestination('')
  }

  // Titres des pages
  const pageTitles = {
    dashboard: 'Dashboard',
    vols: 'Gestion des vols',
    avions: 'Gestion des avions',
    destinations: 'Destinations',
    reservations: 'Réservations',
    statistiques: 'Statistiques',
    parametres: 'Paramètres'
  }

  // Descriptions des pages
  const pageDescriptions = {
    dashboard: 'Bienvenue dans votre espace de gestion.',
    vols: 'Gérez et organisez toutes vos opérations aériennes.',
    avions: 'Gérez votre flotte aérienne.',
    destinations: 'Découvrez et gérez vos destinations.',
    reservations: 'Gérez toutes les réservations de vos passagers.',
    statistiques: 'Consultez les performances de votre plateforme.',
    parametres: 'Gérez les informations de votre compte administrateur.'
  }

  // Afficher Login si l'utilisateur n'est pas connecté
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="logo">
          <span>✈</span>
          SkyManage
          <small>FLIGHT MANAGEMENT</small>
        </div>

        <nav>

          <a
            href="#"
            className={activePage === 'dashboard' ? 'active' : ''}
            onClick={e => {
              e.preventDefault()
              setActivePage('dashboard')
            }}
          >
            ⌂ Dashboard
          </a>

          <a
            href="#"
            className={activePage === 'vols' ? 'active' : ''}
            onClick={e => {
              e.preventDefault()
              setActivePage('vols')
            }}
          >
            ✈ Gestion des vols
          </a>

          <a
            href="#"
            className={activePage === 'avions' ? 'active' : ''}
            onClick={e => {
              e.preventDefault()
              setActivePage('avions')
            }}
          >
            ▣ Avions
          </a>

          <a
            href="#"
            className={activePage === 'destinations' ? 'active' : ''}
            onClick={e => {
              e.preventDefault()
              setActivePage('destinations')
            }}
          >
            📍 Destinations
          </a>

          <a
            href="#"
            className={activePage === 'reservations' ? 'active' : ''}
            onClick={e => {
              e.preventDefault()
              setActivePage('reservations')
            }}
          >
            ▤ Réservations
          </a>

          <a
            href="#"
            className={activePage === 'statistiques' ? 'active' : ''}
            onClick={e => {
              e.preventDefault()
              setActivePage('statistiques')
            }}
          >
            ▥ Statistiques
          </a>

        </nav>

        <div className="sidebar-bottom">

          <a
            href="#"
            className={activePage === 'parametres' ? 'active' : ''}
            onClick={e => {
              e.preventDefault()
              setActivePage('parametres')
            }}
          >
            ⚙ Paramètres
          </a>

          <a
            href="#"
            onClick={e => {
              e.preventDefault()
              handleLogout()
            }}
          >
            ↪ Déconnexion
          </a>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOPBAR */}
        <header className="topbar">

          <div>
            <p className="welcome">ESPACE ADMINISTRATEUR</p>
            <h1>{pageTitles[activePage]}</h1>
            <p>{pageDescriptions[activePage]}</p>
          </div>

          <div className="admin">
            <span>👤</span>
            <div>
              <strong>
                {localStorage.getItem('skyManageNom') || 'Administrateur'}
              </strong>
              <small>Admin</small>
            </div>
          </div>

        </header>

        {/* PAGE AVIONS */}
        {activePage === 'avions' ? (

          <Avions
            planes={planes}
            setPlanes={setPlanes}
          />

        ) : activePage === 'destinations' ? (

          <Destinations
            destinations={destinations}
            setDestinations={setDestinations}
          />

        ) : activePage === 'reservations' ? (

          <Reservations />

        ) : activePage === 'statistiques' ? (

          <Statistiques />

        ) : activePage === 'parametres' ? (

          <Parametres />

        ) : (

          <>

            {/* DASHBOARD */}
            {activePage === 'dashboard' && (

              <>

                <section className="hero">
                  <div className="hero-text">
                    <p>WELCOME ABOARD</p>

                    <h2>
                      Voyagez plus loin,
                      <br />
                      gérez plus facilement.
                    </h2>

                    <span>
                      Votre plateforme intelligente de gestion des vols.
                    </span>
                  </div>
                </section>

                <section className="stats">

                  <div className="stat-card">
                    <div className="stat-icon">✈</div>
                    <div>
                      <p>Total des vols</p>
                      <h2>{flights.length}</h2>
                      <small>Vols enregistrés</small>
                    </div>
                  </div>

                  <div className="stat-card">
                    <div className="stat-icon">✓</div>
                    <div>
                      <p>Vols actifs</p>
                      <h2>{activeFlights}</h2>
                      <small>Vols programmés ou en cours</small>
                    </div>
                  </div>

                  <div className="stat-card">
                    <div className="stat-icon">♙</div>
                    <div>
                      <p>Passagers</p>
                      <h2>2 450</h2>
                      <small>Passagers enregistrés</small>
                    </div>
                  </div>

                  <div className="stat-card">
                    <div className="stat-icon">◎</div>
                    <div>
                      <p>Destinations</p>
                      <h2>{destinationsCount}</h2>
                      <small>Villes disponibles</small>
                    </div>
                  </div>

                </section>

              </>

            )}

            {/* FLIGHTS */}
            <section className="flights-section">

              <div className="section-header">

                <div>
                  <h2>
                    {activePage === 'dashboard'
                      ? 'Derniers vols'
                      : 'Gestion des vols'}
                  </h2>

                  <p>
                    {activePage === 'dashboard'
                      ? 'Voici un aperçu de vos dernières opérations.'
                      : 'Consultez et gérez toutes les opérations aériennes.'}
                  </p>
                </div>

                {activePage === 'vols' && (
                  <button
                    className="add-button"
                    onClick={openAddModal}
                  >
                    + Ajouter un vol
                  </button>
                )}

              </div>

              {/* RECHERCHE ET FILTRES */}
              {activePage === 'vols' && (

                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '22px',
                  alignItems: 'center'
                }}>

                  <input
                    type="text"
                    placeholder="🔎 Rechercher un vol, une ville..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    style={{
                      flex: '1',
                      minWidth: '220px',
                      padding: '12px 15px',
                      border: '1px solid #d5e0ea',
                      borderRadius: '8px',
                      outline: 'none'
                    }}
                  />

                  <select
                    value={filterStatus}
                    onChange={e => setFilterStatus(e.target.value)}
                    style={{
                      padding: '12px',
                      border: '1px solid #d5e0ea',
                      borderRadius: '8px',
                      minWidth: '160px'
                    }}
                  >
                    <option value="">Tous les statuts</option>

                    {statuses.map(status => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}

                  </select>

                  <select
                    value={filterDestination}
                    onChange={e => setFilterDestination(e.target.value)}
                    style={{
                      padding: '12px',
                      border: '1px solid #d5e0ea',
                      borderRadius: '8px',
                      minWidth: '160px'
                    }}
                  >
                    <option value="">Toutes les destinations</option>

                    {destinations.map(destination => (
                      <option key={destination.id} value={destination.city}>
                        {destination.city}
                      </option>
                    ))}

                  </select>

                  <button
                    type="button"
                    onClick={resetFilters}
                    style={{
                      padding: '12px 18px',
                      border: 'none',
                      borderRadius: '8px',
                      background: '#102A43',
                      color: 'white',
                      cursor: 'pointer'
                    }}
                  >
                    Réinitialiser
                  </button>

                </div>

              )}

              {activePage === 'vols' && (
                <p style={{
                  color: '#64748b',
                  fontSize: '13px',
                  marginBottom: '12px'
                }}>
                  {filteredFlights.length} vol(s) trouvé(s)
                </p>
              )}

              <div className="table-container">

                <table>

                  <thead>
                    <tr>
                      <th>Numéro</th>
                      <th>Départ</th>
                      <th>Destination</th>
                      <th>Date</th>
                      <th>Heure</th>
                      <th>Durée</th>
                      <th>Avion</th>
                      <th>Statut</th>

                      {activePage === 'vols' && (
                        <th>Actions</th>
                      )}
                    </tr>
                  </thead>

                  <tbody>

                    {displayedFlights.length === 0 ? (

                      <tr>
                        <td
                          colSpan={activePage === 'vols' ? 9 : 8}
                          className="empty-message"
                        >
                          {activePage === 'vols'
                            ? 'Aucun vol ne correspond à votre recherche.'
                            : 'Aucun vol enregistré.'}
                        </td>
                      </tr>

                    ) : (

                      displayedFlights.map(flight => (

                        <tr key={flight.number}>

                          <td>{flight.number}</td>
                          <td>{flight.departure}</td>
                          <td>{flight.destination}</td>

                          <td>
                            {flight.date.split('-').reverse().join('/')}
                          </td>

                          <td>{flight.time || '09:00'}</td>

                          <td>
                            {formatDuration(Number(flight.duration) || 120)}
                          </td>

                          <td>
                            {flight.planeRegistration || 'Non assigné'}
                          </td>

                          <td>
                            <span className={`status ${getStatusClass(flight.status)}`}>
                              {flight.status}
                            </span>
                          </td>

                          {activePage === 'vols' && (

                            <td>
                              <div className="action-buttons">

                                <button
                                  className="edit-button"
                                  onClick={() => openEditModal(flight)}
                                  title="Modifier"
                                >
                                  ✎
                                </button>

                                <button
                                  className="delete-button"
                                  onClick={() => deleteFlight(flight.number)}
                                  title="Supprimer"
                                >
                                  🗑
                                </button>

                              </div>
                            </td>

                          )}

                        </tr>

                      ))

                    )}

                  </tbody>

                </table>

              </div>

            </section>

          </>

        )}

      </main>

      {/* MODAL AJOUT / MODIFICATION VOL */}
      {showModal && (

        <div className="modal-overlay">

          <div className="modal">

            <button
              type="button"
              className="close-modal"
              onClick={closeModal}
            >
              ×
            </button>

            <h2>
              {editingNumber !== null
                ? 'Modifier le vol'
                : 'Ajouter un vol'}
            </h2>

            <p>Remplissez les informations du vol.</p>

            <form onSubmit={handleSubmit}>

              <label>Numéro du vol</label>

              <input
                type="text"
                name="number"
                placeholder="Ex: AT620"
                value={formData.number}
                onChange={handleChange}
                required
              />

              <label>Ville de départ</label>

              <select
                name="departure"
                value={formData.departure}
                onChange={handleChange}
                required
              >
                <option value="">Choisir une ville</option>

                {cities.map(city => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}

              </select>

              <label>Destination</label>

              <select
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                required
              >
                <option value="">Choisir une destination</option>

                {destinations
                  .filter(destination => destination.city !== formData.departure)
                  .map(destination => (
                    <option
                      key={destination.id}
                      value={destination.city}
                    >
                      {destination.city} - {destination.country}
                    </option>
                  ))}

                {formData.destination &&
                  !destinations.some(
                    destination => destination.city === formData.destination
                  ) && (
                    <option value={formData.destination}>
                      {formData.destination}
                    </option>
                  )}

              </select>

              <label>Choisir un avion</label>

              <select
                name="planeRegistration"
                value={formData.planeRegistration}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionner un avion</option>

                {availablePlanes.map(plane => (
                  <option
                    key={plane.id}
                    value={plane.registration}
                  >
                    {plane.registration} - {plane.model} ({plane.capacity} places)
                  </option>
                ))}

                {formData.planeRegistration &&
                  !planes.some(
                    plane => plane.registration === formData.planeRegistration
                  ) && (
                    <option value={formData.planeRegistration}>
                      {formData.planeRegistration} (Avion introuvable)
                    </option>
                  )}

              </select>

              {availablePlanes.length === 0 && (
                <p style={{ color: '#c0392b', fontSize: '13px' }}>
                  Aucun avion disponible. Ajoutez un avion ou changez son statut.
                </p>
              )}

              <label>Date du vol</label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />

              <label>Heure du vol</label>

              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />

              <label>Durée du vol (minutes)</label>

              <input
                type="number"
                name="duration"
                min="1"
                max="1440"
                step="1"
                placeholder="Ex: 120"
                value={formData.duration}
                onChange={handleChange}
                required
              />

              <small style={{
                display: 'block',
                color: '#64748b',
                marginTop: '-8px',
                marginBottom: '12px'
              }}>
                Exemple : 120 minutes = 2 heures.
              </small>

              <label>Statut du vol</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="save-button"
                disabled={availablePlanes.length === 0}
              >
                {editingNumber !== null
                  ? 'Enregistrer les modifications'
                  : 'Enregistrer le vol'}
              </button>

              <button
                type="button"
                className="cancel-button"
                onClick={closeModal}
              >
                Annuler
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  )
}

export default App
