
import { useEffect, useState } from 'react'
import './Statistiques.css'

function Statistiques() {
  const [flights, setFlights] = useState([])
  const [reservations, setReservations] = useState([])
  const [planes, setPlanes] = useState([])

  useEffect(() => {
    try {
      const savedFlights = JSON.parse(
        localStorage.getItem('skyManageFlights')
      ) || []

      const savedReservations = JSON.parse(
        localStorage.getItem('skyManageReservations')
      ) || []

      const savedPlanes = JSON.parse(
        localStorage.getItem('skyManagePlanes')
      ) || []

      setFlights(savedFlights)
      setReservations(savedReservations)
      setPlanes(savedPlanes)
    } catch {
      setFlights([])
      setReservations([])
      setPlanes([])
    }
  }, [])

  const flightStatuses = [
    { name: 'Programmé', color: '#3979B9' },
    { name: 'En attente', color: '#E5A52D' },
    { name: 'En cours', color: '#20A58A' },
    { name: 'Terminé', color: '#6C9B75' },
    { name: 'Annulé', color: '#D65B5B' }
  ]

  const reservationStatuses = [
    { name: 'Confirmée', color: '#218653' },
    { name: 'En attente', color: '#D69B26' },
    { name: 'Annulée', color: '#C44242' }
  ]

  function getCount(list, status) {
    return list.filter(item => item.status === status).length
  }

  function getPercentage(count, total) {
    return total === 0 ? 0 : Math.round((count / total) * 100)
  }

  const completedFlights = getCount(flights, 'Terminé')
  const cancelledFlights = getCount(flights, 'Annulé')

  const activeFlights = flights.filter(
    flight =>
      flight.status === 'Programmé' ||
      flight.status === 'En cours'
  ).length

  const confirmedReservations = getCount(reservations, 'Confirmée')
  const pendingReservations = getCount(reservations, 'En attente')
  const cancelledReservations = getCount(reservations, 'Annulée')

  // Récupérer les réservations non annulées
  const activeReservations = reservations.filter(
    reservation =>
      reservation.status === 'Confirmée' ||
      reservation.status === 'En attente'
  )

  // Calculer les places réservées
  const reservedSeats = activeReservations.reduce(
    (total, reservation) => total + Number(reservation.seats || 0),
    0
  )

  // Calculer la capacité totale des avions associés aux vols
  // Chaque vol possède sa propre capacité disponible.
  const totalCapacity = flights.reduce((total, flight) => {
    const plane = planes.find(
      item => item.registration === flight.planeRegistration
    )

    if (!plane || plane.status === 'Maintenance') {
      return total
    }

    return total + Number(plane.capacity || 0)
  }, 0)

  // Places disponibles
  const availableSeats = Math.max(0, totalCapacity - reservedSeats)

  // Taux de remplissage
  const fillingRate = totalCapacity === 0
    ? 0
    : Math.round((reservedSeats / totalCapacity) * 100)

  return (
    <div className="statistics-page">

      <div className="statistics-heading">
        <h2>Vue générale des statistiques</h2>
        <p>Suivez les performances de votre plateforme SkyManage.</p>
      </div>

      {/* CARTES PRINCIPALES */}
      <div className="statistics-cards">

        <div className="statistics-card">
          <div className="statistics-icon">✈</div>
          <div>
            <p>Total des vols</p>
            <h2>{flights.length}</h2>
            <small>Vols enregistrés</small>
          </div>
        </div>

        <div className="statistics-card">
          <div className="statistics-icon">✓</div>
          <div>
            <p>Vols actifs</p>
            <h2>{activeFlights}</h2>
            <small>Programmés ou en cours</small>
          </div>
        </div>

        <div className="statistics-card">
          <div className="statistics-icon">▤</div>
          <div>
            <p>Réservations</p>
            <h2>{reservations.length}</h2>
            <small>Total des réservations</small>
          </div>
        </div>

        <div className="statistics-card">
          <div className="statistics-icon">★</div>
          <div>
            <p>Confirmées</p>
            <h2>{confirmedReservations}</h2>
            <small>Réservations confirmées</small>
          </div>
        </div>

      </div>

      {/* CAPACITÉ DES AVIONS */}
      <section className="statistics-section">

        <div className="statistics-section-title">
          <h2>Capacité des avions</h2>
          <span>Suivi des places</span>
        </div>

        <div className="statistics-cards">

          <div className="statistics-card">
            <div className="statistics-icon">💺</div>
            <div>
              <p>Capacité totale</p>
              <h2>{totalCapacity}</h2>
              <small>Places disponibles dans la flotte affectée</small>
            </div>
          </div>

          <div className="statistics-card">
            <div className="statistics-icon">👥</div>
            <div>
              <p>Places réservées</p>
              <h2>{reservedSeats}</h2>
              <small>Confirmées et en attente</small>
            </div>
          </div>

          <div className="statistics-card">
            <div className="statistics-icon">✓</div>
            <div>
              <p>Places disponibles</p>
              <h2>{availableSeats}</h2>
              <small>Places encore libres</small>
            </div>
          </div>

          <div className="statistics-card">
            <div className="statistics-icon">📊</div>
            <div>
              <p>Taux de remplissage</p>
              <h2>{fillingRate}%</h2>
              <small>Occupation totale des avions</small>
            </div>
          </div>

        </div>

        <div className="statistics-details">
          <div className="statistics-label">
            <span>Taux de remplissage de la flotte</span>
            <strong>{fillingRate}%</strong>
          </div>

          <div className="statistics-progress">
            <div
              className="statistics-progress-fill"
              style={{
                width: `${Math.min(fillingRate, 100)}%`,
                background: '#218653'
              }}
            />
          </div>
        </div>

      </section>

      {/* STATISTIQUES DES VOLS */}
      <section className="statistics-section">

        <div className="statistics-section-title">
          <h2>Statistiques des vols</h2>
          <span>{flights.length} vols au total</span>
        </div>

        <div className="statistics-details">

          {flightStatuses.map(item => {
            const count = getCount(flights, item.name)
            const percentage = getPercentage(count, flights.length)

            return (
              <div className="statistics-row" key={item.name}>

                <div className="statistics-label">
                  <span>{item.name}</span>
                  <strong>{count} ({percentage}%)</strong>
                </div>

                <div className="statistics-progress">
                  <div
                    className="statistics-progress-fill"
                    style={{
                      width: `${percentage}%`,
                      background: item.color
                    }}
                  />
                </div>

              </div>
            )
          })}

        </div>

      </section>

      {/* STATISTIQUES DES RÉSERVATIONS */}
      <section className="statistics-section">

        <div className="statistics-section-title">
          <h2>Statistiques des réservations</h2>
          <span>{reservations.length} réservations au total</span>
        </div>

        <div className="statistics-details">

          {reservationStatuses.map(item => {
            const count = getCount(reservations, item.name)
            const percentage = getPercentage(count, reservations.length)

            return (
              <div className="statistics-row" key={item.name}>

                <div className="statistics-label">
                  <span>{item.name}</span>
                  <strong>{count} ({percentage}%)</strong>
                </div>

                <div className="statistics-progress">
                  <div
                    className="statistics-progress-fill"
                    style={{
                      width: `${percentage}%`,
                      background: item.color
                    }}
                  />
                </div>

              </div>
            )
          })}

        </div>

      </section>

      {/* RÉSUMÉ */}
      <section className="statistics-summary">

        <h2>Résumé général</h2>

        <div className="summary-grid">

          <div>
            <span>Vols terminés</span>
            <strong>{completedFlights}</strong>
          </div>

          <div>
            <span>Vols annulés</span>
            <strong>{cancelledFlights}</strong>
          </div>

          <div>
            <span>En attente</span>
            <strong>{pendingReservations}</strong>
          </div>

          <div>
            <span>Réservations annulées</span>
            <strong>{cancelledReservations}</strong>
          </div>

        </div>

      </section>

    </div>
  )
}

export default Statistiques
