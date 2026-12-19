
import { useEffect, useState } from 'react'
import './Destinations.css'

const initialDestinations = [
  { id: 1, city: 'Paris', country: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600' },
  { id: 2, city: 'Madrid', country: 'Spain', image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600' },
  { id: 3, city: 'Rome', country: 'Italy', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600' },
  { id: 4, city: 'Istanbul', country: 'Turkey', image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600' },
  { id: 5, city: 'London', country: 'United Kingdom', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600' },
  { id: 6, city: 'Dubai', country: 'United Arab Emirates', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600' }
]

function getSavedDestinations() {
  try {
    const saved = localStorage.getItem('skyManageDestinations')
    return saved ? JSON.parse(saved) : initialDestinations
  } catch {
    return initialDestinations
  }
}

function Destinations() {
  const [destinations, setDestinations] = useState(getSavedDestinations)
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    city: '',
    country: '',
    image: ''
  })

  useEffect(() => {
    localStorage.setItem('skyManageDestinations', JSON.stringify(destinations))
  }, [destinations])

  function resetForm() {
    setFormData({ city: '', country: '', image: '' })
    setEditingId(null)
  }

  function openAddModal() {
    resetForm()
    setShowModal(true)
  }

  function openEditModal(destination) {
    setFormData({
      city: destination.city,
      country: destination.country,
      image: destination.image
    })
    setEditingId(destination.id)
    setShowModal(true)
  }

  function closeModal() {
    setShowModal(false)
    resetForm()
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const city = formData.city.trim()
    const country = formData.country.trim()

    const exists = destinations.some(destination =>
      destination.city.toLowerCase() === city.toLowerCase() &&
      destination.id !== editingId
    )

    if (exists) {
      alert('Cette destination existe déjà !')
      return
    }

    const destinationData = {
      id: editingId ?? Date.now(),
      city,
      country,
      image: formData.image.trim() ||
        'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600'
    }

    if (editingId !== null) {
      setDestinations(current =>
        current.map(destination =>
          destination.id === editingId ? destinationData : destination
        )
      )
      alert('Destination modifiée avec succès !')
    } else {
      setDestinations(current => [...current, destinationData])
      alert('Destination ajoutée avec succès !')
    }

    closeModal()
  }

  function deleteDestination(id) {
    const confirmed = window.confirm(
      'Voulez-vous vraiment supprimer cette destination ?'
    )

    if (confirmed) {
      setDestinations(current =>
        current.filter(destination => destination.id !== id)
      )
    }
  }

  return (
    <div className="destinations-page">

      <div className="destinations-header">
        <div>
          <h2>Nos destinations</h2>
          <p>Découvrez et gérez les destinations de vos vols.</p>
        </div>

        <button className="destination-add-button" onClick={openAddModal}>
          + Ajouter une destination
        </button>
      </div>

      <div className="destination-count">
        <div>
          <span>🌍</span>
          <div>
            <p>Total des destinations</p>
            <h2>{destinations.length}</h2>
          </div>
        </div>
      </div>

      <div className="destinations-grid">

        {destinations.length === 0 ? (
          <p className="destination-empty">
            Aucune destination enregistrée.
          </p>
        ) : (
          destinations.map(destination => (
            <div className="destination-card" key={destination.id}>

              <img
                src={destination.image}
                alt={destination.city}
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600'
                }}
              />

              <div className="destination-info">
                <span className="destination-label">DESTINATION</span>

                <h3>{destination.city}</h3>

                <p>📍 {destination.country}</p>

                <div className="destination-actions">
                  <button
                    className="destination-edit"
                    onClick={() => openEditModal(destination)}
                  >
                    ✎ Modifier
                  </button>

                  <button
                    className="destination-delete"
                    onClick={() => deleteDestination(destination.id)}
                  >
                    🗑 Supprimer
                  </button>
                </div>
              </div>

            </div>
          ))
        )}

      </div>

      {showModal && (
        <div className="modal-overlay">

          <div className="modal destination-modal">

            <button
              type="button"
              className="close-modal"
              onClick={closeModal}
            >
              ×
            </button>

            <h2>
              {editingId !== null
                ? 'Modifier la destination'
                : 'Ajouter une destination'}
            </h2>

            <p>Remplissez les informations de la destination.</p>

            <form onSubmit={handleSubmit}>

              <label>Nom de la ville</label>
              <input
                type="text"
                name="city"
                placeholder="Ex: Paris"
                value={formData.city}
                onChange={handleChange}
                required
              />

              <label>Pays</label>
              <input
                type="text"
                name="country"
                placeholder="Ex: France"
                value={formData.country}
                onChange={handleChange}
                required
              />

              <label>Lien de l'image</label>
              <input
                type="url"
                name="image"
                placeholder="https://..."
                value={formData.image}
                onChange={handleChange}
              />

              <button type="submit" className="save-button">
                Enregistrer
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

export default Destinations
