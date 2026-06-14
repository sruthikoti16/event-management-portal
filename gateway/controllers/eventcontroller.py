from fastapi import APIRouter, Header
import httpx

router = APIRouter(prefix="/events")

SPRING_URL = "http://localhost:8082/"

# Dashboard
@router.get("/dashboard")
async def dashboard(Token: str = Header(None)):

    async with httpx.AsyncClient() as client:
        response = await client.get(
            SPRING_URL + "events/dashboard",
            headers={"Token": Token} if Token else {}
        )

    return response.json()

# Get All Events
@router.get("/")
async def getAllEvents():

    async with httpx.AsyncClient() as client:
        response = await client.get(
            SPRING_URL + "events"
        )

    return response.json()

# Create Event
@router.post("/")
async def createEvent(data: dict):

    async with httpx.AsyncClient() as client:
        response = await client.post(
            SPRING_URL + "events",
            json=data
        )

    return response.json()