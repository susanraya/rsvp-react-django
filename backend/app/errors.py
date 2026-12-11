"""Error codes returned by the API.

One constant per error an endpoint returns, with its HTTP status and a short
message. Views reference these by name; the serializers describe the shared
error response shape.
"""

EMAIL_ALREADY_REGISTERED = {
    "code": "email_already_registered",
    "status": 409,
    "message": "An account already exists for this email.",
}

VALIDATION_ERROR = {
    "code": "validation_error",
    "status": 400,
    "message": "One or more fields need correcting.",
}
