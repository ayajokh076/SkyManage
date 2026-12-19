
import { useState } from 'react'
import './Parametres.css'

function Parametres() {
  const [nom, setNom] = useState(
    localStorage.getItem('skyManageNom') || 'Administrateur'
  )

  const [email, setEmail] = useState(
    localStorage.getItem('skyManageEmail') || 'admin@skymanage.com'
  )

  const [ancienMotDePasse, setAncienMotDePasse] = useState('')
  const [nouveauMotDePasse, setNouveauMotDePasse] = useState('')
  const [confirmation, setConfirmation] = useState('')

  const enregistrerProfil = (e) => {
    e.preventDefault()

    if (!nom.trim() || !email.trim()) {
      alert('Veuillez remplir tous les champs.')
      return
    }

    localStorage.setItem('skyManageNom', nom)
    localStorage.setItem('skyManageEmail', email)

    alert('Profil modifié avec succès !')
  }

  const changerMotDePasse = (e) => {
    e.preventDefault()

    if (!ancienMotDePasse || !nouveauMotDePasse || !confirmation) {
      alert('Veuillez remplir tous les champs.')
      return
    }

    if (nouveauMotDePasse.length < 6) {
      alert('Le nouveau mot de passe doit contenir au moins 6 caractères.')
      return
    }

    if (nouveauMotDePasse !== confirmation) {
      alert('Les mots de passe ne correspondent pas.')
      return
    }

    alert('Mot de passe modifié (simulation locale).')

    setAncienMotDePasse('')
    setNouveauMotDePasse('')
    setConfirmation('')
  }

  return (
    <div className="parametres-page">
      <div className="parametres-header">
        <h2>Paramètres du compte</h2>
        <p>Gérez vos informations personnelles et votre sécurité.</p>
      </div>

      <div className="parametres-card">
        <div className="parametres-card-header">
          <h3>Informations du profil</h3>
          <p>Modifiez les informations de votre compte administrateur.</p>
        </div>

        <form onSubmit={enregistrerProfil}>
          <div className="parametres-field">
            <label>Nom complet</label>
            <input
              type="text"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              placeholder="Votre nom"
            />
          </div>

          <div className="parametres-field">
            <label>Adresse e-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse e-mail"
            />
          </div>

          <button type="submit" className="parametres-button">
            Enregistrer les modifications
          </button>
        </form>
      </div>

      <div className="parametres-card">
        <div className="parametres-card-header">
          <h3>Changer le mot de passe</h3>
          <p>Cette fonction est une simulation locale uniquement.</p>
        </div>

        <form onSubmit={changerMotDePasse}>
          <div className="parametres-field">
            <label>Ancien mot de passe</label>
            <input
              type="password"
              value={ancienMotDePasse}
              onChange={(e) => setAncienMotDePasse(e.target.value)}
              placeholder="Ancien mot de passe"
            />
          </div>

          <div className="parametres-field">
            <label>Nouveau mot de passe</label>
            <input
              type="password"
              value={nouveauMotDePasse}
              onChange={(e) => setNouveauMotDePasse(e.target.value)}
              placeholder="Minimum 6 caractères"
            />
          </div>

          <div className="parametres-field">
            <label>Confirmer le mot de passe</label>
            <input
              type="password"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              placeholder="Confirmer le mot de passe"
            />
          </div>

          <button type="submit" className="parametres-button">
            Changer le mot de passe
          </button>
        </form>
      </div>
    </div>
  )
}

export default Parametres
