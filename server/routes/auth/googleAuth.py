
import os
from fastapi import APIRouter, Response, Request
from pydantic import BaseModel
from sqlmodel import select
from datetime import timedelta, datetime, timezone
from google.oauth2 import id_token
from google.auth.transport import requests

from util.db import SessionDep
from util.security import get_password_hash, create_access_token

from models.sqlModels import User, UserAuthProvider

class GoogleToken(BaseModel):
    credential: str 

router = APIRouter()

@router.post("/auth/google")
async def google_auth(
    token: GoogleToken, 
    response: Response,
    # request: Request,
    session:SessionDep
    ):
    
    google_client_id = os.environ.get("GOOGLE_CLIENT_ID")
    dummy_password = os.environ.get("DUMMY_PASSWORD")

    try:
        print(f"Recived json:" , token.credential)

        idinfo = id_token.verify_oauth2_token(token.credential,requests.Request(), google_client_id)
        print(f"Google token:", idinfo)

        user_email = idinfo.get("email")
        first_name = idinfo.get("given_name")
        last_name = idinfo.get("family_name")
        auth_provider = idinfo.get("iss")
        provider_id = idinfo.get("sub")



        # existing_user = session.exec(select(User).where(User.email == user_email)).first()

        # if not existing_user:
        #     first_name = idinfo.get("given_name")
        #     last_name = idinfo.get("family_name")
        #     auth_provider = idinfo.get("iss")
        #     provider_id = idinfo.get("sub")
            
        #     new_user = User(
        #         firstName= first_name,
        #         lastName= last_name,
        #         email= user_email,
        #         password= get_password_hash(dummy_password),
        #         auth_provider=UserAuthProvider.google,
        #         provider_id= provider_id
        #     )
        #     session.add(new_user)
        #     session.commit()
        #     session.refresh(new_user)

        # user_obj = new_user or existing_user

        #     # # Check if the request has a cookie named 'user_session'
        #     # if "user_session" in request.cookies:
        #     #     response.delete_cookie(key="user_session", 
        #     #                 path="/",
        #     #                 domain=".tajuwa.com",
        #     #                 secure=True,
        #     #                 httponly=True,
        #     #                 samesite="None",)

        # print(f"DEBUG(createAccount): User object BEFORE token creation: ID={user_obj.id}, Name={user_obj.firstName}, Email={user_obj.email}, Role={user_obj.role}")
        # access_token_expires = timedelta(minutes=int(access_token_expire_minuites))

        # access_token = create_access_token(
        #         data = {"sub": str(user_obj.id),
        #                 "user_name": user_obj.firstName,
        #                 "user_email": user_obj.email,
        #                 "role": user_obj.role
        #                 }, 
        #                 expires_delta= access_token_expires
        #             )
        # expire_time = datetime.now(timezone.utc) + timedelta(minutes=int(access_token_expire_minuites))

        # expires_str = expire_time.strftime("%a, %d-%b-%Y %H:%M:%S GMT")

        # response.set_cookie(key="user_session",
        #                 value=access_token,
        #                 secure=True,
        #                 httponly=True,
        #                 samesite="None",
        #                 # partitioned=False,
        #                 # max_age= access_token_expire_minuites* 60,
        #                 expires= expires_str, 
        #                 path="/",
        #                 domain=".tajuwa.com",  
        #             )
        response.status_code = 200


        return {
            "message": "Authentication Successful",  
            "data": idinfo,
            # "user id": user_obj.id,
            # "access_token": access_token,
            # "firstName":first_name,
            # "lastName": last_name,
            # "email": user_email,
            # "auth provider": auth_provider,
            # "provider id": provider_id,
        }

    except Exception as e:  # Be more specific
        print(f"Token authentication failed: {e}")
        response.status_code = 400
        return {"error": "Authentication failed", "details": str(e)}