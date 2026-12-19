
import { useEffect, useState } from 'react'
import './Reservations.css'

const initialReservations = [
  {
    id: 1,
    client: 'Sara Ahmed',
    flight: 'AT204',
    date: '2026-12-20',
    seats: 2,
    status: 'Confirmée'
  },
  {
    id: 2,
    client: 'Youssef Karim',
    flight: 'AT305',
    date: '2026-12-21',
    seats: 1,
    status: 'En attente'
  },
  {
    id: 3,
    client: 'Salma Ali',
    flight: 'AT410',
    date: '2026-12-22',
    seats: 3,
    status: 'Annulée'
  }
]

function Reservations() {
  const [reservations, setReservations] = useState(() => {
    const saved = localStorage.getItem('skyManageReservations')
    return saved ? JSON.parse(saved) : initialReservations
  })

  const [flights] = useState(() => {
    const saved = localStorage.getItem('skyManageFlights')
    return saved ? JSON.parse(saved) : []
  })

  const [planes] = useState(() => {
    const saved = localStorage.getItem('skyManagePlanes')
    return saved ? JSON.parse(saved) : []
  })

  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const emptyForm = {
    client: '',
    flight: '',
    date: '',
    seats: 1,
    status: 'En attente'
  }

  const [formData, setFormData] = useState(emptyForm)

  useEffect(() => {
    localStorage.setItem(
      'skyManageReservations',
      JSON.stringify(reservations)
    )
  }, [reservations])

  // Trouver le vol sélectionné
  const selectedFlight = flights.find(
    flight => flight.number === formData.flight
  )

  // Trouver l'avion associé au vol
  const selectedPlane = planes.find(
    plane => plane.registration === selectedFlight?.planeRegistration
  )

  // Calculer les places déjà réservées pour ce vol
  const occupiedSeats = reservations.reduce((total, reservation) => {
    const isSameFlight = reservation.flight === formData.flight
    const isNotCancelled = reservation.status !== 'Annulée'
    const isNotEditing = reservation.id !== editingId

    if (isSameFlight && isNotCancelled && isNotEditing) {
      return total + Number(reservation.seats)
    }

    return total
  }, 0)

  // Places restantes
  const remainingSeats = selectedPlane
    ? selectedPlane.capacity - occupiedSeats
    : 0

  function openAddModal() {
    setEditingId(null)
    setFormData(emptyForm)
    setShowModal(true)
  }

  function openEditModal(reservation) {
    setEditingId(reservation.id)

    setFormData({
      client: reservation.client,
      flight: reservation.flight,
      date: reservation.date,
      seats: reservation.seats,
      status: reservation.status
    })

    setShowModal(true)
  }

  // Choisir un vol et récupérer sa date
  function handleFlightChange(e) {
    const selectedNumber = e.target.value

    const flight = flights.find(
      item => item.number === selectedNumber
    )

    setFormData({
      ...formData,
      flight: selectedNumber,
      date: flight ? flight.date : ''
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!formData.client.trim() || !formData.flight || !formData.date) {
      alert('Veuillez remplir tous les champs.')
      return
    }

    const seats = Number(formData.seats)

    if (!Number.isInteger(seats) || seats < 1) {
      alert('Le nombre de places doit être un entier supérieur à zéro.')
      return
    }

    if (!selectedFlight) {
      alert('Vol introuvable.')
      return
    }

    if (!selectedPlane) {
      alert('Aucun avion associé à ce vol. Vérifiez la gestion des vols.')
      return
    }

    if (selectedPlane.status === 'Maintenance') {
      alert('Impossible de réserver un vol avec un avion en maintenance.')
      return
    }

    // Vérifier la capacité seulement si la réservation n'est pas annulée
    if (formData.status !== 'Annulée') {
      if (seats + occupiedSeats > Number(selectedPlane.capacity)) {
        alert(
          `Capacité dépassée !\n\n` +
          `Capacité de l'avion : ${selectedPlane.capacity} places\n` +
          `Places déjà réservées : ${occupiedSeats}\n` +
          `Places encore disponibles : ${Math.max(0, remainingSeats)}\n\n` +
          `Veuillez choisir un nombre de places inférieur ou égal aux places disponibles.`
        )
        return
      }
    }

    const reservationData = {
      ...formData,
      seats,
      id: editingId ?? Date.now()
    }

    if (editingId !== null) {
      setReservations(current =>
        current.map(reservation =>
          reservation.id === editingId
            ? reservationData
            : reservation
        )
      )
    } else {
      setReservations(current => [
        ...current,
        reservationData
      ])
    }

    setShowModal(false)
    setFormData(emptyForm)
    setEditingId(null)
  }

  function deleteReservation(id) {
    if (window.confirm('Voulez-vous supprimer cette réservation ?')) {
      setReservations(current =>
        current.filter(item => item.id !== id)
      )
    }
  }

  return (
    <div className="reservations-page">

      <div className="reservations-header">
        <div>
          <h2>Gestion des réservations</h2>
          <p>Gérez toutes les réservations de vos passagers.</p>
        </div>

        <button className="reservation-add-btn" onClick={openAddModal}>
          + Ajouter une réservation
        </button>
      </div>

      <div className="reservation-count">
        <span>Total des réservations</span>
        <strong>{reservations.length}</strong>
      </div>

      <div className="reservations-table-container">
        <table className="reservations-table">
          <thead>
            <tr>
              <th>Passager</th>
              <th>Vol</th>
              <th>Date</th>
              <th>Places</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {reservations.map(reservation => (
              <tr key={reservation.id}>
                <td>{reservation.client}</td>
                <td>{reservation.flight}</td>
                <td>{reservation.date}</td>
                <td>{reservation.seats}</td>
                <td>
                  <span className={`reservation-status ${reservation.status.toLowerCase().replace(' ', '-')}`}>
                    {reservation.status}
                  </span>
                </td>
                <td>
                  <div className="reservation-actions">
                    <button onClick={() => openEditModal(reservation)}>
                      Modifier
                    </button>

                    <button onClick={() => deleteReservation(reservation.id)}>
                      Supprimer
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {reservations.length === 0 && (
              <tr>
                <td colSpan="6" className="reservation-empty">
                  Aucune réservation trouvée.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">

            <h2>
              {editingId !== null
                ? 'Modifier la réservation'
                : 'Nouvelle réservation'}
            </h2>

            <form onSubmit={handleSubmit}>

              <label>Nom du passager</label>
              <input
                type="text"
                value={formData.client}
                onChange={e => setFormData({
                  ...formData,
                  client: e.target.value
                })}
                placeholder="Nom complet"
                required
              />

              <label>Choisir un vol</label>
              <select
                value={formData.flight}
                onChange={handleFlightChange}
                required
              >
                <option value="">-- Sélectionner un vol --</option>

                {formData.flight &&
                  !flights.some(flight => flight.number === formData.flight) && (
                    <option value={formData.flight}>
                      {formData.flight} (Vol introuvable)
                    </option>
                  )}

                {flights.map(flight => (
                  <option key={flight.number} value={flight.number}>
                    {flight.number} - {flight.departure} vers {flight.destination}
                  </option>
                ))}
              </select>

              {flights.length === 0 && (
                <p style={{ color: '#c0392b', fontSize: '13px' }}>
                  Aucun vol disponible. Ajoutez d'abord un vol.
                </p>
              )}

              <label>Date du vol</label>
              <input
                type="date"
                value={formData.date}
                readOnly
                required
              />

              <label>Nombre de places</label>
              <input
                type="number"
                min="1"
                step="1"
                value={formData.seats}
                onChange={e => setFormData({
                  ...formData,
                  seats: e.target.value
                })}
                required
              />

              {selectedFlight && (
                <div style={{
                  background: '#EAF2F8',
                  padding: '12px',
                  borderRadius: '8px',
                  margin: '10px 0',
                  color: '#102A43',
                  fontSize: '14px'
                }}>
                  {selectedPlane ? (
                    <>
                      <p>Avion : <strong>{selectedPlane.registration}</strong></p>
                      <p>Capacité : <strong>{selectedPlane.capacity} places</strong></p>
                      <p>Places déjà réservées : <strong>{occupiedSeats}</strong></p>
                      <p>Places restantes : <strong>{Math.max(0, remainingSeats)}</strong></p>
                    </>
                  ) : (
                    <p style={{ color: '#c0392b' }}>
                      Aucun avion associé à ce vol.
                    </p>
                  )}
                </div>
              )}

              <label>Statut</label>
              <select
                value={formData.status}
                onChange={e => setFormData({
                  ...formData,
                  status: e.target.value
                })}
              >
                <option>En attente</option>
                <option>Confirmée</option>
                <option>Annulée</option>
              </select>

              <div className="modal-actions">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                >
                  Annuler
                </button>

                <button type="submit" disabled={flights.length === 0}>
                  {editingId !== null ? 'Enregistrer' : 'Ajouter'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default Reservations
