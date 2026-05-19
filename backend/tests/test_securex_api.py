"""SECUREX backend API tests - prototype mocked data."""
import os
import pytest
import requests

BASE_URL = os.environ.get("EXPO_PUBLIC_BACKEND_URL", "https://matching-ops.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def s():
    sess = requests.Session()
    sess.headers.update({"Content-Type": "application/json"})
    return sess


# ----- Health -----
class TestHealth:
    def test_root(self, s):
        r = s.get(f"{API}/", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data.get("app") == "SECUREX API"
        assert "slogan" in data


# ----- Agents -----
class TestAgents:
    def test_list_agents(self, s):
        r = s.get(f"{API}/agents", timeout=15)
        assert r.status_code == 200
        agents = r.json()
        assert isinstance(agents, list) and len(agents) >= 8
        a = agents[0]
        assert "id" in a and "code" in a and "first_name" in a
        assert "_id" not in a

    def test_list_agents_filter_status(self, s):
        r = s.get(f"{API}/agents?status=pending", timeout=15)
        assert r.status_code == 200
        items = r.json()
        assert all(a["status"] == "pending" for a in items)

    def test_get_agent_404(self, s):
        r = s.get(f"{API}/agents/nonexistent", timeout=15)
        assert r.status_code == 404


# ----- Missions -----
class TestMissions:
    def test_list_missions(self, s):
        r = s.get(f"{API}/missions", timeout=15)
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list) and len(items) >= 8
        m = items[0]
        for k in ["id", "code", "title", "job", "status"]:
            assert k in m
        assert "_id" not in m

    def test_filter_urgent_missions(self, s):
        r = s.get(f"{API}/missions?urgent=true", timeout=15)
        assert r.status_code == 200
        assert all(m["urgent"] is True for m in r.json())

    def test_create_mission_and_accept(self, s):
        payload = {
            "title": "TEST_mission e2e",
            "description": "test desc",
            "job": "Agent de sécurité",
            "skills": ["Accueil"],
            "languages_required": ["Français"],
            "permits_required": ["Permis B"],
            "certifications_required": ["Carte professionnelle"],
            "experience_min": 1,
            "location": "Site TEST",
            "city": "Paris",
            "region": "Île-de-France",
            "start_date": "30/05/2025",
            "end_date": "30/05/2025",
            "start_time": "08:00",
            "end_time": "18:00",
            "hourly_rate": 17.0,
            "estimated_total": 170.0,
            "contract_type": "Mission ponctuelle",
            "selection_mode": "both",
            "consignes": "",
            "urgent": True,
        }
        r = s.post(f"{API}/missions", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "mission" in data and "notified_count" in data
        mid = data["mission"]["id"]
        assert data["mission"]["status"] == "published"
        assert data["notified_count"] >= 8

        # GET verify
        gr = s.get(f"{API}/missions/{mid}", timeout=15)
        assert gr.status_code == 200
        assert gr.json()["title"] == payload["title"]

        # Accept
        ar = s.post(f"{API}/missions/{mid}/accept", json={}, timeout=15)
        assert ar.status_code == 200
        assert ar.json()["success"] is True

        # Verify status changed
        gr2 = s.get(f"{API}/missions/{mid}", timeout=15)
        assert gr2.json()["status"] == "in_progress"

        # Cleanup not exposed via API; leave TEST_ data (cosmetic only)

    def test_reject_mission(self, s):
        r = s.post(f"{API}/missions/any-id/reject", json={}, timeout=15)
        assert r.status_code == 200
        assert r.json()["success"] is True

    def test_accept_missing_mission(self, s):
        r = s.post(f"{API}/missions/does-not-exist/accept", json={}, timeout=15)
        assert r.status_code == 404


# ----- Matching -----
class TestMatching:
    def test_matching_returns_scored_agents(self, s):
        missions = s.get(f"{API}/missions", timeout=15).json()
        mid = missions[0]["id"]
        r = s.get(f"{API}/matching/{mid}", timeout=15)
        assert r.status_code == 200
        results = r.json()
        assert isinstance(results, list) and len(results) > 0
        assert "match_score" in results[0]
        # sorted desc
        scores = [x["match_score"] for x in results]
        assert scores == sorted(scores, reverse=True)


# ----- Admin -----
class TestAdmin:
    def test_admin_dashboard(self, s):
        r = s.get(f"{API}/admin/dashboard", timeout=15)
        assert r.status_code == 200
        d = r.json()
        for k in ["entreprises_actives", "agents_actifs", "missions_actives",
                  "missions_en_cours", "missions_urgentes", "signalements_ouverts",
                  "taux_satisfaction", "top_entreprises", "activity_feed", "missions_repartition"]:
            assert k in d, f"missing {k}"
        assert len(d["top_entreprises"]) == 5
        assert len(d["activity_feed"]) >= 5

    def test_admin_validations(self, s):
        r = s.get(f"{API}/admin/validations", timeout=15)
        assert r.status_code == 200
        d = r.json()
        assert "entreprises" in d and "agents" in d
        assert all(e["status"] == "pending" for e in d["entreprises"])
        assert all(a["status"] == "pending" for a in d["agents"])

    def test_admin_signalements(self, s):
        r = s.get(f"{API}/admin/signalements", timeout=15)
        assert r.status_code == 200
        d = r.json()
        assert "items" in d and "counts" in d
        for k in ["signalements", "bloques", "avertissements", "resolus"]:
            assert k in d["counts"]
        assert len(d["items"]) >= 8

    def test_admin_incidents(self, s):
        r = s.get(f"{API}/admin/incidents", timeout=15)
        assert r.status_code == 200
        d = r.json()
        assert "items" in d and "counts" in d and "services" in d
        assert len(d["items"]) >= 8
        assert len(d["services"]) >= 6


# ----- Entreprises -----
class TestEntreprises:
    def test_list_entreprises(self, s):
        r = s.get(f"{API}/entreprises", timeout=15)
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list) and len(items) >= 6


# ----- Notify -----
class TestNotify:
    def test_simulate(self, s):
        r = s.post(f"{API}/notify/simulate", json={"target": "agents", "count": 24}, timeout=15)
        assert r.status_code == 200
        d = r.json()
        assert d["success"] is True and "channels" in d
