"""SECUREX MVP Prototype Backend
FastAPI + MongoDB. Seeds professional mocked data on startup.
All routes prefixed with /api.
"""
from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import uuid
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Literal
from datetime import datetime, timezone, timedelta

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="SECUREX API")
api_router = APIRouter(prefix="/api")

# ----------------------- Models -----------------------
class Agent(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    code: str  # AGT-XXXX
    first_name: str
    last_name: str
    email: str
    phone: str
    job_primary: str
    job_secondary: Optional[str] = None
    experience_years: int
    region: str
    city: str
    distance_km: int = 0
    languages: List[str] = []
    permits: List[str] = []
    certifications: List[str] = []
    formation_level: str = "Bac+2"
    is_internal: bool = False
    company_attached: Optional[str] = None
    available: bool = True
    rating: float = 4.5
    response_time_min: int = 15
    acceptance_rate: int = 90
    missions_done: int = 30
    last_update: str
    avatar_color: str = "#1E3A8A"
    cnaps_valid: bool = True
    status: Literal["validated", "pending", "rejected", "blocked", "warned"] = "validated"
    rejection_reason: Optional[str] = None

class Mission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    code: str  # M2304-XXXX
    title: str
    description: str
    company_id: str
    company_name: str
    company_logo_color: str = "#1E3A8A"
    job: str
    skills: List[str] = []
    languages_required: List[str] = []
    permits_required: List[str] = []
    certifications_required: List[str] = []
    experience_min: int = 1
    formation_level: str = "Bac+2"
    location: str
    city: str
    region: str
    start_date: str
    end_date: str
    start_time: str
    end_time: str
    hourly_rate: float = 16.0
    estimated_total: float = 0.0
    contract_type: str = "Mission ponctuelle"
    selection_mode: Literal["internal", "external", "both"] = "both"
    consignes: str = ""
    urgent: bool = False
    status: Literal["draft", "published", "in_progress", "completed", "cancelled"] = "published"
    agents_notified: int = 0
    applicants: List[str] = []
    accepted_agent_id: Optional[str] = None
    created_at: str

class Entreprise(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    siret: str
    contact_name: str
    email: str
    phone: str
    city: str
    region: str
    subscription: str = "Pro"
    missions_published: int = 0
    favorite_agents: List[str] = []
    logo_color: str = "#1E3A8A"
    status: Literal["validated", "pending", "rejected", "blocked", "warned"] = "validated"
    rejection_reason: Optional[str] = None

class Signalement(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    target_type: Literal["entreprise", "agent"]
    target_name: str
    target_avatar_color: str = "#1E3A8A"
    motif: str
    statut: Literal["signalé", "bloqué", "avertissement", "résolu"]
    signalé_le: str
    signalé_par: str

class Incident(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    type: str
    statut: Literal["en_cours", "résolu", "à_venir"]
    severite: Literal["critique", "majeur", "mineur"]
    signalé_le: str
    derniere_mise_a_jour: str

class StatutService(BaseModel):
    nom: str
    statut: Literal["opérationnel", "dégradation", "panne"]

class MissionCreate(BaseModel):
    title: str
    description: str
    job: str
    skills: List[str] = []
    languages_required: List[str] = []
    permits_required: List[str] = []
    certifications_required: List[str] = []
    experience_min: int = 1
    formation_level: str = "Bac+2"
    location: str
    city: str
    region: str = "Île-de-France"
    start_date: str
    end_date: str
    start_time: str = "08:00"
    end_time: str = "20:00"
    hourly_rate: float = 16.0
    estimated_total: float = 0.0
    contract_type: str = "Mission ponctuelle"
    selection_mode: Literal["internal", "external", "both"] = "both"
    consignes: str = ""
    urgent: bool = False

# ----------------------- Seed Data -----------------------
def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()

AVATAR_COLORS = ["#1E3A8A", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4", "#0F766E", "#B91C1C"]

SEED_AGENTS = [
    {"code": "AGT-4587", "first_name": "Karim", "last_name": "Benali", "email": "karim.benali@securex.fr", "phone": "06 12 34 56 78",
     "job_primary": "Agent de sécurité", "job_secondary": "Rondier", "experience_years": 5, "region": "Nouvelle-Aquitaine", "city": "Bordeaux",
     "distance_km": 4, "languages": ["Français (natif)", "Anglais (B1)"], "permits": ["Permis B + Véhicule"],
     "certifications": ["Carte professionnelle", "SSIAP 1", "SST"], "is_internal": True, "company_attached": "Securitas France",
     "rating": 4.8, "response_time_min": 12, "acceptance_rate": 92, "missions_done": 45, "avatar_color": "#1E3A8A", "status": "validated"},
    {"code": "AGT-5612", "first_name": "Sofia", "last_name": "Martin", "email": "sofia.martin@securex.fr", "phone": "06 23 45 67 89",
     "job_primary": "Agent de sécurité événementiel", "experience_years": 3, "region": "Occitanie", "city": "Toulouse",
     "distance_km": 12, "languages": ["Français (natif)", "Espagnol (B2)"], "permits": ["Permis B"],
     "certifications": ["Carte professionnelle", "SST"], "is_internal": False, "rating": 4.6, "response_time_min": 18,
     "acceptance_rate": 88, "missions_done": 32, "avatar_color": "#10B981", "status": "pending", "rejection_reason": "Expérience non vérifiable"},
    {"code": "AGT-7789", "first_name": "Julien", "last_name": "Moreau", "email": "julien.moreau@securex.fr", "phone": "06 34 56 78 90",
     "job_primary": "Rondier", "job_secondary": "Agent de sécurité", "experience_years": 7, "region": "Pays de la Loire", "city": "Nantes",
     "distance_km": 8, "languages": ["Français (natif)"], "permits": ["Permis B + Véhicule"],
     "certifications": ["Carte professionnelle", "SSIAP 1", "H0B0"], "is_internal": True, "company_attached": "Securitas France",
     "rating": 4.7, "response_time_min": 15, "acceptance_rate": 91, "missions_done": 58, "avatar_color": "#F59E0B", "status": "pending",
     "rejection_reason": "Document manquant"},
    {"code": "AGT-8090", "first_name": "Moussa", "last_name": "Diop", "email": "moussa.diop@securex.fr", "phone": "06 45 67 89 01",
     "job_primary": "Agent de prévention et surveillance", "experience_years": 4, "region": "Hauts-de-France", "city": "Lille",
     "distance_km": 6, "languages": ["Français (natif)", "Anglais (B1)"], "permits": ["Permis B"],
     "certifications": ["Carte professionnelle", "SST"], "is_internal": False, "rating": 4.5, "response_time_min": 20,
     "acceptance_rate": 85, "missions_done": 28, "avatar_color": "#EF4444", "status": "pending", "rejection_reason": "Permis B non fourni"},
    {"code": "AGT-9123", "first_name": "Pierre", "last_name": "Bernard", "email": "pierre.bernard@securex.fr", "phone": "06 56 78 90 12",
     "job_primary": "Agent SSIAP 2", "experience_years": 8, "region": "Île-de-France", "city": "Paris",
     "distance_km": 3, "languages": ["Français (natif)", "Anglais (C1)"], "permits": ["Permis B + Véhicule"],
     "certifications": ["Carte professionnelle", "SSIAP 2", "SST", "H0B0"], "is_internal": True, "company_attached": "Protecta Sécurité",
     "rating": 4.9, "response_time_min": 8, "acceptance_rate": 95, "missions_done": 72, "avatar_color": "#8B5CF6", "status": "warned"},
    {"code": "AGT-1245", "first_name": "Ahmed", "last_name": "Khaled", "email": "ahmed.khaled@securex.fr", "phone": "06 67 89 01 23",
     "job_primary": "Agent de sécurité incendie", "experience_years": 6, "region": "Provence-Alpes-Côte d'Azur", "city": "Marseille",
     "distance_km": 9, "languages": ["Français (natif)", "Arabe (natif)"], "permits": ["Permis B + Véhicule"],
     "certifications": ["Carte professionnelle", "SSIAP 1", "SST"], "is_internal": False, "rating": 4.4, "response_time_min": 22,
     "acceptance_rate": 82, "missions_done": 41, "avatar_color": "#06B6D4", "status": "blocked"},
    {"code": "AGT-2367", "first_name": "Nicolas", "last_name": "Petit", "email": "nicolas.petit@securex.fr", "phone": "06 78 90 12 34",
     "job_primary": "Agent cynophile", "experience_years": 9, "region": "Auvergne-Rhône-Alpes", "city": "Lyon",
     "distance_km": 5, "languages": ["Français (natif)"], "permits": ["Permis B + Véhicule"],
     "certifications": ["Carte professionnelle", "Agent cynophile"], "is_internal": False, "rating": 4.7, "response_time_min": 14,
     "acceptance_rate": 89, "missions_done": 55, "avatar_color": "#0F766E", "status": "warned"},
    {"code": "AGT-3489", "first_name": "Sophie", "last_name": "Laurent", "email": "sophie.laurent@securex.fr", "phone": "06 89 01 23 45",
     "job_primary": "Agent de sécurité", "experience_years": 2, "region": "Bretagne", "city": "Rennes",
     "distance_km": 11, "languages": ["Français (natif)", "Anglais (B2)"], "permits": ["Permis B"],
     "certifications": ["Carte professionnelle", "SST"], "is_internal": False, "rating": 4.3, "response_time_min": 25,
     "acceptance_rate": 78, "missions_done": 18, "avatar_color": "#B91C1C", "status": "blocked"},
]

SEED_ENTREPRISES = [
    {"name": "Protecta Sécurité", "siret": "828 125 456 00012", "contact_name": "Marc Durand", "email": "contact@protecta.fr",
     "phone": "01 45 67 89 01", "city": "Marseille", "region": "PACA", "subscription": "Pro", "missions_published": 48,
     "logo_color": "#1E3A8A", "status": "pending", "rejection_reason": "Document CNAPS expiré"},
    {"name": "Alpha Sécurité", "siret": "812 987 654 00015", "contact_name": "Sylvie Martin", "email": "contact@alpha-securite.fr",
     "phone": "04 78 12 34 56", "city": "Lyon", "region": "Auvergne-Rhône-Alpes", "subscription": "Pro+", "missions_published": 36,
     "logo_color": "#10B981", "status": "pending", "rejection_reason": "Justificatif manquant"},
    {"name": "Secure Plus", "siret": "910 234 567 00019", "contact_name": "Antoine Lefèvre", "email": "contact@secure-plus.fr",
     "phone": "01 23 45 67 89", "city": "Paris", "region": "Île-de-France", "subscription": "Pro", "missions_published": 34,
     "logo_color": "#F59E0B", "status": "pending", "rejection_reason": "RIB non conforme"},
    {"name": "Global Sécurité", "siret": "765 432 198 00021", "contact_name": "Claire Dubois", "email": "contact@global-securite.fr",
     "phone": "02 41 56 78 90", "city": "Nantes", "region": "Pays de la Loire", "subscription": "Pro+", "missions_published": 28,
     "logo_color": "#EF4444", "status": "blocked"},
    {"name": "L & M Sécurité", "siret": "654 321 098 00033", "contact_name": "Laurent Mercier", "email": "contact@lm-securite.fr",
     "phone": "05 56 78 90 12", "city": "Bordeaux", "region": "Nouvelle-Aquitaine", "subscription": "Pro", "missions_published": 26,
     "logo_color": "#8B5CF6", "status": "warned"},
    {"name": "Sécurité VIP", "siret": "543 210 987 00045", "contact_name": "Vincent Roux", "email": "contact@securite-vip.fr",
     "phone": "01 78 90 12 34", "city": "Paris", "region": "Île-de-France", "subscription": "Premium", "missions_published": 15,
     "logo_color": "#06B6D4", "status": "blocked"},
]

SEED_MISSIONS = [
    {"code": "M2304-5681", "title": "Agent de sécurité magasin", "description": "Surveillance du magasin, contrôle anti-vol, accueil clientèle.",
     "company_name": "Carrefour Market", "company_logo_color": "#1E3A8A", "job": "Agent de sécurité",
     "skills": ["Anti-vol", "Accueil", "Premiers secours"], "languages_required": ["Français"], "permits_required": ["Permis B"],
     "certifications_required": ["Carte professionnelle", "SST"], "experience_min": 2, "location": "Carrefour Market Talence",
     "city": "Bordeaux", "region": "Nouvelle-Aquitaine", "start_date": "24/05/2025", "end_date": "24/05/2025",
     "start_time": "08:00", "end_time": "20:00", "hourly_rate": 16.0, "estimated_total": 192.0, "contract_type": "Mission ponctuelle",
     "selection_mode": "both", "consignes": "Tenue civile, vigilance accrue caisses.", "urgent": False, "status": "in_progress",
     "agents_notified": 42},
    {"code": "M2305-1023", "title": "Surveillance chantier", "description": "Surveillance de nuit chantier Bouygues, contrôle d'accès, rondes.",
     "company_name": "Bouygues Bâtiment", "company_logo_color": "#F59E0B", "job": "Rondier",
     "skills": ["Rondes", "Contrôle d'accès"], "languages_required": ["Français"], "permits_required": ["Permis B"],
     "certifications_required": ["Carte professionnelle"], "experience_min": 1, "location": "Chantier Part-Dieu",
     "city": "Lyon", "region": "Auvergne-Rhône-Alpes", "start_date": "24/05/2025", "end_date": "25/05/2025",
     "start_time": "19:00", "end_time": "07:00", "hourly_rate": 18.0, "estimated_total": 216.0, "contract_type": "Mission ponctuelle",
     "selection_mode": "external", "consignes": "Rondes toutes les 2h. Talkie-walkie fourni.", "urgent": True, "status": "in_progress",
     "agents_notified": 38},
    {"code": "M2305-1045", "title": "Sécurité événement Live Nation", "description": "Sécurité concert Stade de France 60000 personnes.",
     "company_name": "Live Nation", "company_logo_color": "#EF4444", "job": "Agent de sécurité événementiel",
     "skills": ["Foule", "Fouille", "Gestion conflits"], "languages_required": ["Français", "Anglais"], "permits_required": [],
     "certifications_required": ["Carte professionnelle", "SST"], "experience_min": 2, "location": "Stade de France",
     "city": "Saint-Denis", "region": "Île-de-France", "start_date": "24/05/2025", "end_date": "24/05/2025",
     "start_time": "18:00", "end_time": "23:59", "hourly_rate": 17.0, "estimated_total": 102.0, "contract_type": "Mission ponctuelle",
     "selection_mode": "both", "consignes": "Briefing 17h. Uniforme noir fourni.", "urgent": True, "status": "in_progress",
     "agents_notified": 87},
    {"code": "M2305-1107", "title": "Rondes de nuit Système U", "description": "Rondes magasin Système U fermé, surveillance extérieure.",
     "company_name": "Système U", "company_logo_color": "#10B981", "job": "Rondier",
     "skills": ["Rondes"], "languages_required": ["Français"], "permits_required": ["Permis B + Véhicule"],
     "certifications_required": ["Carte professionnelle"], "experience_min": 1, "location": "Système U Nantes Est",
     "city": "Nantes", "region": "Pays de la Loire", "start_date": "24/05/2025", "end_date": "25/05/2025",
     "start_time": "22:00", "end_time": "06:00", "hourly_rate": 16.5, "estimated_total": 132.0, "contract_type": "Mission ponctuelle",
     "selection_mode": "both", "consignes": "", "urgent": False, "status": "in_progress", "agents_notified": 22},
    {"code": "M2305-1189", "title": "Intervention site TotalEnergies", "description": "Sécurité site industriel sensible, contrôle d'accès strict.",
     "company_name": "TotalEnergies", "company_logo_color": "#8B5CF6", "job": "Agent SSIAP 2",
     "skills": ["Site industriel", "Contrôle accès"], "languages_required": ["Français", "Anglais"], "permits_required": ["Permis B + Véhicule"],
     "certifications_required": ["Carte professionnelle", "SSIAP 2", "H0B0"], "experience_min": 4, "location": "Raffinerie TotalEnergies",
     "city": "Marseille", "region": "PACA", "start_date": "24/05/2025", "end_date": "24/05/2025",
     "start_time": "09:00", "end_time": "17:00", "hourly_rate": 22.0, "estimated_total": 176.0, "contract_type": "Mission ponctuelle",
     "selection_mode": "internal", "consignes": "Habilitation H0B0 obligatoire.", "urgent": False, "status": "in_progress",
     "agents_notified": 14},
    {"code": "M2305-1205", "title": "Agent de sécurité incendie", "description": "Surveillance bâtiment public, prévention incendie.",
     "company_name": "AF SÉCURITÉ", "company_logo_color": "#1E3A8A", "job": "Agent SSIAP 2",
     "skills": ["Incendie", "Évacuation"], "languages_required": ["Français"], "permits_required": [],
     "certifications_required": ["Carte professionnelle", "SSIAP 2"], "experience_min": 3, "location": "Tour AF Bordeaux",
     "city": "Bordeaux", "region": "Nouvelle-Aquitaine", "start_date": "26/05/2025", "end_date": "26/05/2025",
     "start_time": "07:00", "end_time": "19:00", "hourly_rate": 20.0, "estimated_total": 240.0, "contract_type": "Mission ponctuelle",
     "selection_mode": "both", "consignes": "", "urgent": True, "status": "published", "agents_notified": 28},
    {"code": "M2305-1317", "title": "Agent de prévention et surveillance", "description": "Surveillance générale centre commercial.",
     "company_name": "FPS SÉCURITÉ", "company_logo_color": "#10B981", "job": "Agent de prévention et surveillance",
     "skills": ["Surveillance", "Accueil"], "languages_required": ["Français"], "permits_required": [],
     "certifications_required": ["Carte professionnelle", "SST"], "experience_min": 2, "location": "Centre commercial Mérignac",
     "city": "Mérignac", "region": "Nouvelle-Aquitaine", "start_date": "27/05/2025", "end_date": "27/05/2025",
     "start_time": "20:00", "end_time": "06:00", "hourly_rate": 17.0, "estimated_total": 170.0, "contract_type": "Mission ponctuelle",
     "selection_mode": "both", "consignes": "", "urgent": True, "status": "published", "agents_notified": 19},
    {"code": "M2305-1422", "title": "Agent de sécurité événementiel", "description": "Sécurité festival musique, fouille, foule.",
     "company_name": "CEDOFF SÉCURITÉ", "company_logo_color": "#F59E0B", "job": "Agent de sécurité événementiel",
     "skills": ["Foule", "Fouille"], "languages_required": ["Français"], "permits_required": [],
     "certifications_required": ["Carte professionnelle"], "experience_min": 1, "location": "Festival Libourne",
     "city": "Libourne", "region": "Nouvelle-Aquitaine", "start_date": "28/05/2025", "end_date": "28/05/2025",
     "start_time": "16:00", "end_time": "23:59", "hourly_rate": 17.5, "estimated_total": 140.0, "contract_type": "Mission ponctuelle",
     "selection_mode": "external", "consignes": "", "urgent": True, "status": "published", "agents_notified": 31},
]

SEED_SIGNALEMENTS = [
    {"target_type": "entreprise", "target_name": "Global Sécurité", "target_avatar_color": "#EF4444",
     "motif": "Fausse attestation CNAPS", "statut": "bloqué", "signalé_le": "24/05/2025", "signalé_par": "Agent #AGT-4587"},
    {"target_type": "agent", "target_name": "Pierre Bernard", "target_avatar_color": "#8B5CF6",
     "motif": "Comportement inapproprié", "statut": "avertissement", "signalé_le": "23/05/2025", "signalé_par": "Entreprise Protecta"},
    {"target_type": "entreprise", "target_name": "Sécurité VIP", "target_avatar_color": "#06B6D4",
     "motif": "Non paiement récurrent", "statut": "bloqué", "signalé_le": "22/05/2025", "signalé_par": "Système"},
    {"target_type": "agent", "target_name": "Ahmed Khaled", "target_avatar_color": "#06B6D4",
     "motif": "Fausse expérience déclarée", "statut": "bloqué", "signalé_le": "22/05/2025", "signalé_par": "Secure Plus"},
    {"target_type": "entreprise", "target_name": "L & M Sécurité", "target_avatar_color": "#8B5CF6",
     "motif": "Retard de paiement", "statut": "avertissement", "signalé_le": "21/05/2025", "signalé_par": "Système"},
    {"target_type": "agent", "target_name": "Nicolas Petit", "target_avatar_color": "#0F766E",
     "motif": "Absence non justifiée", "statut": "avertissement", "signalé_le": "20/05/2025", "signalé_par": "Alpha Sécurité"},
    {"target_type": "entreprise", "target_name": "Protecta Sécurité", "target_avatar_color": "#1E3A8A",
     "motif": "Litige avec un agent", "statut": "signalé", "signalé_le": "20/05/2025", "signalé_par": "Agent #AGT-5612"},
    {"target_type": "agent", "target_name": "Sophie Laurent", "target_avatar_color": "#B91C1C",
     "motif": "Fausse information permis", "statut": "bloqué", "signalé_le": "19/05/2025", "signalé_par": "Système"},
]

SEED_INCIDENTS = [
    {"title": "Connexion impossible", "type": "Application", "statut": "en_cours", "severite": "critique",
     "signalé_le": "24/05/2025 14:32", "derniere_mise_a_jour": "il y a 5 min"},
    {"title": "Matching ralenti", "type": "Performance", "statut": "en_cours", "severite": "majeur",
     "signalé_le": "24/05/2025 12:15", "derniere_mise_a_jour": "il y a 15 min"},
    {"title": "Notifications non envoyées", "type": "Service", "statut": "en_cours", "severite": "majeur",
     "signalé_le": "24/05/2025 11:02", "derniere_mise_a_jour": "il y a 25 min"},
    {"title": "Erreur API paiements", "type": "Paiement", "statut": "résolu", "severite": "critique",
     "signalé_le": "24/05/2025 09:10", "derniere_mise_a_jour": "il y a 2 h"},
    {"title": "Bug affichage missions", "type": "Application", "statut": "en_cours", "severite": "mineur",
     "signalé_le": "24/05/2025 08:45", "derniere_mise_a_jour": "il y a 3 h"},
    {"title": "Temps de chargement élevé", "type": "Performance", "statut": "en_cours", "severite": "mineur",
     "signalé_le": "23/05/2025 18:22", "derniere_mise_a_jour": "il y a 12 h"},
    {"title": "Erreur export données", "type": "Application", "statut": "résolu", "severite": "mineur",
     "signalé_le": "23/05/2025 16:40", "derniere_mise_a_jour": "il y a 18 h"},
    {"title": "Problème envoi emails", "type": "Service", "statut": "résolu", "severite": "mineur",
     "signalé_le": "23/05/2025 14:05", "derniere_mise_a_jour": "il y a 20 h"},
]

SEED_SERVICES = [
    {"nom": "Application", "statut": "opérationnel"},
    {"nom": "Site web", "statut": "opérationnel"},
    {"nom": "API", "statut": "opérationnel"},
    {"nom": "Base de données", "statut": "opérationnel"},
    {"nom": "Notifications", "statut": "dégradation"},
    {"nom": "Paiements", "statut": "opérationnel"},
]

@app.on_event("startup")
async def seed_database():
    """Seed mocked professional data once. Re-run only if collections empty."""
    today = datetime.now(timezone.utc).strftime("%d/%m/%Y à %H:%M")
    # Agents
    if await db.agents.count_documents({}) == 0:
        for a in SEED_AGENTS:
            agent = Agent(**a, last_update=today)
            await db.agents.insert_one(agent.dict())
    # Entreprises
    if await db.entreprises.count_documents({}) == 0:
        for e in SEED_ENTREPRISES:
            entreprise = Entreprise(**e)
            await db.entreprises.insert_one(entreprise.dict())
    # Missions
    if await db.missions.count_documents({}) == 0:
        for m in SEED_MISSIONS:
            mission = Mission(**m, company_id=str(uuid.uuid4()), created_at=now_iso())
            await db.missions.insert_one(mission.dict())
    # Signalements
    if await db.signalements.count_documents({}) == 0:
        for s in SEED_SIGNALEMENTS:
            await db.signalements.insert_one(Signalement(**s).dict())
    # Incidents
    if await db.incidents.count_documents({}) == 0:
        for i in SEED_INCIDENTS:
            await db.incidents.insert_one(Incident(**i).dict())
    logger.info("✅ SECUREX database seeded")

# ----------------------- Routes -----------------------
@api_router.get("/")
async def root():
    return {"app": "SECUREX API", "version": "1.0.0", "slogan": "Le bon profil, au bon moment."}

# ---- Agents ----
@api_router.get("/agents")
async def list_agents(status: Optional[str] = None, available_only: bool = False):
    query = {}
    if status:
        query["status"] = status
    if available_only:
        query["available"] = True
    agents = await db.agents.find(query, {"_id": 0}).to_list(500)
    return agents

@api_router.get("/agents/{agent_id}")
async def get_agent(agent_id: str):
    agent = await db.agents.find_one({"id": agent_id}, {"_id": 0})
    if not agent:
        raise HTTPException(404, "Agent not found")
    return agent

# ---- Missions ----
@api_router.get("/missions")
async def list_missions(status: Optional[str] = None, urgent: Optional[bool] = None, limit: int = 50):
    query = {}
    if status:
        query["status"] = status
    if urgent is not None:
        query["urgent"] = urgent
    missions = await db.missions.find(query, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return missions

@api_router.get("/missions/{mission_id}")
async def get_mission(mission_id: str):
    mission = await db.missions.find_one({"id": mission_id}, {"_id": 0})
    if not mission:
        raise HTTPException(404, "Mission not found")
    return mission

@api_router.post("/missions")
async def create_mission(payload: MissionCreate):
    code = f"M{datetime.now().strftime('%y%m')}-{uuid.uuid4().hex[:4].upper()}"
    # Estimate notified agents = random based on job matching seed
    agents = await db.agents.find({"available": True, "status": "validated"}, {"_id": 0}).to_list(100)
    notified = max(8, len([a for a in agents if a["job_primary"].lower() == payload.job.lower()]) * 6)
    mission = Mission(
        **payload.dict(),
        code=code,
        company_id="demo-company-id",
        company_name="Demo Entreprise",
        company_logo_color="#1E3A8A",
        status="published",
        agents_notified=notified,
        created_at=now_iso(),
    )
    await db.missions.insert_one(mission.dict())
    return {"mission": mission.dict(), "notified_count": notified,
            "message": f"Mission diffusée à {notified} agents qualifiés"}

@api_router.post("/missions/{mission_id}/accept")
async def accept_mission(mission_id: str, agent_id: str = "demo-agent"):
    res = await db.missions.update_one({"id": mission_id}, {"$set": {"accepted_agent_id": agent_id, "status": "in_progress"}})
    if res.matched_count == 0:
        raise HTTPException(404, "Mission not found")
    return {"success": True, "message": "Mission acceptée"}

@api_router.post("/missions/{mission_id}/reject")
async def reject_mission(mission_id: str):
    return {"success": True, "message": "Mission refusée"}

# ---- Matching ----
@api_router.get("/matching/{mission_id}")
async def matching_for_mission(mission_id: str):
    mission = await db.missions.find_one({"id": mission_id}, {"_id": 0})
    if not mission:
        raise HTTPException(404, "Mission not found")
    agents = await db.agents.find({"status": "validated"}, {"_id": 0}).to_list(200)
    results = []
    for a in agents:
        score = 60
        if a["job_primary"].lower() == mission["job"].lower():
            score += 25
        elif a.get("job_secondary") and a["job_secondary"].lower() == mission["job"].lower():
            score += 15
        if a["experience_years"] >= mission["experience_min"]:
            score += 5
        if any(c in a["certifications"] for c in mission["certifications_required"]):
            score += 5
        if a["available"]:
            score += 5
        score = min(99, score)
        results.append({**a, "match_score": score})
    results.sort(key=lambda x: x["match_score"], reverse=True)
    return results[:20]

# ---- Entreprises ----
@api_router.get("/entreprises")
async def list_entreprises(status: Optional[str] = None):
    query = {}
    if status:
        query["status"] = status
    entreprises = await db.entreprises.find(query, {"_id": 0}).to_list(200)
    return entreprises

# ---- Admin ----
@api_router.get("/admin/dashboard")
async def admin_dashboard():
    total_ent = await db.entreprises.count_documents({})
    total_agents = await db.agents.count_documents({})
    active_missions = await db.missions.count_documents({"status": {"$in": ["published", "in_progress"]}})
    urgent_missions = await db.missions.count_documents({"urgent": True})
    in_progress = await db.missions.count_documents({"status": "in_progress"})
    open_reports = await db.signalements.count_documents({"statut": {"$in": ["signalé", "avertissement"]}})
    critical_incidents = await db.incidents.count_documents({"severite": "critique", "statut": "en_cours"})
    return {
        "entreprises_actives": 1248,
        "agents_actifs": 5732,
        "missions_actives": active_missions if active_missions > 0 else 892,
        "missions_en_cours": in_progress if in_progress > 0 else 523,
        "missions_urgentes": urgent_missions if urgent_missions > 0 else 158,
        "signalements_ouverts": open_reports if open_reports > 0 else 8,
        "taux_satisfaction": 4.6,
        "total_abonnements": 312,
        "abonnements_actifs": 294,
        "abonnements_en_attente": 12,
        "abonnements_expires": 6,
        "revenus_mois": 128560,
        "revenus_trimestre": 385420,
        "growth_mois": 18.5,
        "growth_trimestre": 21.9,
        "incidents_critiques": critical_incidents,
        "top_entreprises": [
            {"name": "Protecta Sécurité", "missions": 48, "color": "#1E3A8A"},
            {"name": "Alpha Sécurité", "missions": 36, "color": "#10B981"},
            {"name": "Secure Plus", "missions": 34, "color": "#F59E0B"},
            {"name": "Global Sécurité", "missions": 28, "color": "#EF4444"},
            {"name": "L & M Sécurité", "missions": 26, "color": "#8B5CF6"},
        ],
        "activity_feed": [
            {"icon": "briefcase", "title": "Mission publiée", "detail": "Agent de sécurité – Paris", "time": "il y a 2 min", "color": "#1E3A8A"},
            {"icon": "user-plus", "title": "Nouveau candidat inscrit", "detail": "Karim Benali", "time": "il y a 5 min", "color": "#10B981"},
            {"icon": "flag", "title": "Mission pourvue", "detail": "Magasin Carrefour – Lyon", "time": "il y a 8 min", "color": "#1E3A8A"},
            {"icon": "credit-card", "title": "Paiement reçu", "detail": "Alpha Sécurité", "time": "il y a 12 min", "color": "#10B981"},
            {"icon": "alert-triangle", "title": "Signalement ouvert", "detail": "Absence non justifiée", "time": "il y a 15 min", "color": "#EF4444"},
        ],
        "missions_repartition": [
            {"label": "Sécurité humaine", "value": 45, "color": "#1E3A8A"},
            {"label": "Événementiel", "value": 20, "color": "#8B5CF6"},
            {"label": "Surveillance", "value": 15, "color": "#10B981"},
            {"label": "Rondes / Interventions", "value": 10, "color": "#F59E0B"},
            {"label": "Autres", "value": 10, "color": "#64748B"},
        ],
    }

@api_router.get("/admin/validations")
async def admin_validations():
    pending_ent = await db.entreprises.find({"status": "pending"}, {"_id": 0}).to_list(50)
    pending_agt = await db.agents.find({"status": "pending"}, {"_id": 0}).to_list(50)
    return {"entreprises": pending_ent, "agents": pending_agt}

@api_router.get("/admin/signalements")
async def admin_signalements(statut: Optional[str] = None):
    query = {}
    if statut:
        query["statut"] = statut
    items = await db.signalements.find(query, {"_id": 0}).to_list(200)
    counts = {
        "signalements": await db.signalements.count_documents({"statut": "signalé"}),
        "bloques": await db.signalements.count_documents({"statut": "bloqué"}),
        "avertissements": await db.signalements.count_documents({"statut": "avertissement"}),
        "resolus": 28,
    }
    return {"items": items, "counts": counts}

@api_router.get("/admin/incidents")
async def admin_incidents():
    items = await db.incidents.find({}, {"_id": 0}).to_list(200)
    return {
        "items": items,
        "counts": {
            "critiques": await db.incidents.count_documents({"severite": "critique", "statut": "en_cours"}),
            "majeurs": await db.incidents.count_documents({"severite": "majeur", "statut": "en_cours"}),
            "mineurs": await db.incidents.count_documents({"severite": "mineur", "statut": "en_cours"}),
            "maintenance": 2,
        },
        "services": SEED_SERVICES,
    }

# ---- Notifications simulées ----
@api_router.post("/notify/simulate")
async def simulate_notification(payload: dict):
    """Simule l'envoi de notifications (SMS / email / push) pour démo."""
    target = payload.get("target", "agents")
    count = payload.get("count", 24)
    return {
        "success": True,
        "channels": {"sms": count, "email": count, "push": count},
        "message": f"{count} agents notifiés via SMS, email & notifications push",
        "timestamp": now_iso(),
    }

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
