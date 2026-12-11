"""Views for API.

Endpoints the approved API spec declares without naming a component that owns them.

Every view is a stub returning a placeholder. The shape comes from the approved
API spec; the behaviour does not exist yet.
"""

import secrets

from django.contrib.auth.hashers import make_password
from django.db import IntegrityError, transaction
from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import extend_schema
from rest_framework.decorators import api_view
from rest_framework.request import Request
from rest_framework.response import Response

from app.errors import EMAIL_ALREADY_REGISTERED, VALIDATION_ERROR
from app.models import Organiser, Session
from app.serializers import ErrorOut, SignupRequest, SignupResponse
from app.stubs import not_implemented


def _field_errors(errors: dict) -> list[dict[str, str]]:
    """Flatten DRF's {field: [messages]} errors into the shared field_errors shape."""
    out: list[dict[str, str]] = []
    for field, messages in errors.items():
        for message in messages:
            out.append({"field": field, "message": str(message)})
    return out


@extend_schema(
    methods=["POST"],
    operation_id="post_api_auth_signup",
    request=SignupRequest,
    responses={
        200: SignupResponse,
        400: ErrorOut,
        409: ErrorOut,
    },
)
@api_view(["POST"])
def api_auth_signup(request: Request) -> Response:
    """POST: Create an organiser account; rejects an already-registered email and invalid email/weak password with field errors; signs in on success."""
    serializer = SignupRequest(data=request.data)
    if not serializer.is_valid():
        return Response(
            {
                "code": VALIDATION_ERROR["code"],
                "message": VALIDATION_ERROR["message"],
                "field_errors": _field_errors(serializer.errors),
            },
            status=VALIDATION_ERROR["status"],
        )

    email = serializer.validated_data["email"]
    password = serializer.validated_data["password"]

    if Organiser.objects.filter(email__iexact=email).exists():
        return Response(
            {
                "code": EMAIL_ALREADY_REGISTERED["code"],
                "message": EMAIL_ALREADY_REGISTERED["message"],
            },
            status=EMAIL_ALREADY_REGISTERED["status"],
        )

    try:
        with transaction.atomic():
            organiser = Organiser.objects.create(
                email=email, password_hash=make_password(password)
            )
    except IntegrityError:
        # Another request created the same email between the check above and here.
        return Response(
            {
                "code": EMAIL_ALREADY_REGISTERED["code"],
                "message": EMAIL_ALREADY_REGISTERED["message"],
            },
            status=EMAIL_ALREADY_REGISTERED["status"],
        )

    session_token = secrets.token_urlsafe(32)
    Session.objects.create(token=session_token, organiser=organiser)

    response = SignupResponse(
        {
            "organiser_id": str(organiser.id),
            "email": organiser.email,
            "session_token": session_token,
        }
    )
    return Response(response.data, status=200)


@extend_schema(
    methods=["POST"],
    operation_id="post_api_auth_login",
    request=OpenApiTypes.OBJECT,
    responses=OpenApiTypes.OBJECT,
)
@api_view(["POST"])
def api_auth_login(request: Request) -> Response:
    """POST: Authenticate organiser; returns opaque session token in body; generic error on mismatch."""
    return Response(not_implemented(request, "/api/auth/login"))


@extend_schema(
    methods=["POST"],
    operation_id="post_api_auth_logout",
    request=OpenApiTypes.OBJECT,
    responses=OpenApiTypes.OBJECT,
)
@api_view(["POST"])
def api_auth_logout(request: Request) -> Response:
    """POST: Revoke the current session token server-side."""
    return Response(not_implemented(request, "/api/auth/logout"))


@extend_schema(methods=["GET"], operation_id="get_api_events", responses=OpenApiTypes.OBJECT)
@extend_schema(
    methods=["POST"],
    operation_id="post_api_events",
    request=OpenApiTypes.OBJECT,
    responses=OpenApiTypes.OBJECT,
)
@api_view(["GET", "POST"])
def api_events(request: Request) -> Response:
    """GET: List only the signed-in organiser's events with confirmed count and max. POST: Create an event with name, date, place and positive max guests; generates the public link."""
    return Response(not_implemented(request, "/api/events"))


@extend_schema(methods=["GET"], operation_id="get_api_events_by_id", responses=OpenApiTypes.OBJECT)
@extend_schema(
    methods=["PATCH"],
    operation_id="patch_api_events_by_id",
    request=OpenApiTypes.OBJECT,
    responses=OpenApiTypes.OBJECT,
)
@extend_schema(
    methods=["DELETE"], operation_id="delete_api_events_by_id", responses=OpenApiTypes.OBJECT
)
@api_view(["GET", "PATCH", "DELETE"])
def api_events_by_id(request: Request, id: str) -> Response:
    """GET: Fetch one owned event; refuses another organiser's event. PATCH: Edit owned event details including max guests; lowering below the confirmed count keeps existing RSVPs but blocks new ones until count falls below. DELETE: Cancel/delete an owned event so its public link no longer accepts RSVPs."""
    return Response(not_implemented(request, "/api/events/{id}"))


@extend_schema(
    methods=["GET"],
    operation_id="get_api_public_events_by_public_token",
    responses=OpenApiTypes.OBJECT,
)
@api_view(["GET"])
def api_public_events_by_public_token(request: Request, public_token: str) -> Response:
    """GET: Public event view for guests; returns details or a not-available message for a cancelled/deleted event."""
    return Response(not_implemented(request, "/api/public/events/{public_token}"))
