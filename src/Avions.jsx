
import { useState } from 'react'
import './Avions.css'

function Avions({ planes, setPlanes }) {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    registration: '',
    model: '',
    capacity: '',
    status: 'Disponible'
  })

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  function openAddForm() {
    setEditingId(null)
    setFormData({
      registration: '',
      model: '',
      capacity: '',
      status: 'Disponible'
    })
    setShowForm(true)
  }

  function openEditForm(plane) {
    setEditingId(plane.id)
    setFormData({
      registration: plane.registration,
      model: plane.model,
      capacity: String(plane.capacity),
      status: plane.status
    })
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditingId(null)
  }

  function handleSubmit(e) {
    e.preventDefault()

    const registration = formData.registration.trim().toUpperCase()

    const duplicate = planes.some(plane =>
      plane.registration.toLowerCase() === registration.toLowerCase() &&
      plane.id !== editingId
    )

    if (duplicate) {
      alert('Ce numéro d’immatriculation existe déjà !')
      return
    }

    const newPlane = {
      id: editingId ?? Date.now(),
      registration,
      model: formData.model.trim(),
      capacity: Number(formData.capacity),
      status: formData.status
    }

    if (editingId !== null) {
      setPlanes(current =>
        current.map(plane =>
          plane.id === editingId ? newPlane : plane
        )
      )
      alert('Avion modifié avec succès !')
    } else {
      setPlanes(current => [...current, newPlane])
      alert('Avion ajouté avec succès !')
    }

    closeForm()
  }

  function deletePlane(id) {
    const confirmed = window.confirm(
      'Voulez-vous vraiment supprimer cet avion ?'
    )

    if (confirmed) {
      setPlanes(current =>
        current.filter(plane => plane.id !== id)
      )
    }
  }

  return (
    <section className="planes-page">

      <div className="planes-header">
        <div>
          <p className="planes-subtitle">GESTION DE LA FLOTTE</p>
          <h2>Nos avions</h2>
          <p>Gérez les informations de votre flotte aérienne.</p>
        </div>

        <button className="plane-add-button" onClick={openAddForm}>
          + Ajouter un avion
        </button>
      </div>

      <div className="planes-summary">
        <div className="plane-summary-card">
          <span>✈</span>
          <div>
            <p>Total des avions</p>
            <h3>{planes.length}</h3>
          </div>
        </div>

        <div className="plane-summary-card">
          <span>✓</span>
          <div>
            <p>Disponibles</p>
            <h3>{planes.filter(p => p.status === 'Disponible').length}</h3>
          </div>
        </div>

        <div className="plane-summary-card">
          <span>⚙</span>
          <div>
            <p>En maintenance</p>
            <h3>{planes.filter(p => p.status === 'Maintenance').length}</h3>
          </div>
        </div>
      </div>

      <div className="planes-table-card">
        <h3>Liste des avions</h3>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Immatriculation</th>
                <th>Modèle</th>
                <th>Capacité</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {planes.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-message">
                    Aucun avion enregistré.
                  </td>
                </tr>
              ) : (
                planes.map(plane => (
                  <tr key={plane.id}>
                    <td>{plane.registration}</td>
                    <td>{plane.model}</td>
                    <td>{plane.capacity} places</td>
                    <td>
                      <span className={`plane-status ${plane.status.toLowerCase().replace(' ', '-')}`}>
                        {plane.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-button"
                          onClick={() => openEditForm(plane)}
                          title="Modifier"
                        >
                          ✎
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => deletePlane(plane.id)}
                          title="Supprimer"
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-modal" onClick={closeForm}>
              ×
            </button>

            <h2>{editingId !== null ? 'Modifier un avion' : 'Ajouter un avion'}</h2>
            <p>Remplissez les informations de l'avion.</p>

            <form onSubmit={handleSubmit}>
              <label>Numéro d'immatriculation</label>
              <input
                type="text"
                name="registration"
                placeholder="Ex: CN-RGA"
                value={formData.registration}
                onChange={handleChange}
                required
              />

              <label>Modèle de l'avion</label>
              <select
                name="model"
                value={formData.model}
                onChange={handleChange}
                required
              >
                <option value="">Choisir un modèle</option>
                <option value="Boeing 737">Boeing 737</option>
                <option value="Boeing 787">Boeing 787</option>
                <option value="Airbus A320">Airbus A320</option>
                <option value="Airbus A330">Airbus A330</option>
                <option value="Airbus A350">Airbus A350</option>
              </select>

              <label>Capacité (nombre de places)</label>
              <input
                type="number"
                name="capacity"
                min="1"
                placeholder="Ex: 180"
                value={formData.capacity}
                onChange={handleChange}
                required
              />

              <label>Statut</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Disponible</option>
                <option>En service</option>
                <option>Maintenance</option>
              </select>

              <button type="submit" className="save-button">
                {editingId !== null ? 'Enregistrer les modifications' : 'Enregistrer l’avion'}
              </button>

              <button type="button" className="cancel-button" onClick={closeForm}>
                Annuler
              </button>
            </form>
          </div>
        </div>
      )}

    </section>
  )
}

export default Avions
