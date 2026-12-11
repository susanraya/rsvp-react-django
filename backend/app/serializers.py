"""DRF serializers, one per request body and per response.

Plain serializers.Serializer, not ModelSerializer: the JSON field names here
are the serializer's field names, used by the generated client.
"""

from rest_framework import serializers


class SignupRequest(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField()

    def validate_password(self, value: str) -> str:
        has_letter = any(c.isalpha() for c in value)
        has_digit = any(c.isdigit() for c in value)
        if len(value) < 8 or not has_letter or not has_digit:
            raise serializers.ValidationError(
                "Password must be at least 8 characters and include a letter and a number."
            )
        return value


class SignupResponse(serializers.Serializer):
    organiser_id = serializers.CharField()
    email = serializers.EmailField()
    session_token = serializers.CharField()


class FieldErrorOut(serializers.Serializer):
    field = serializers.CharField()
    message = serializers.CharField()


class ErrorOut(serializers.Serializer):
    code = serializers.CharField()
    message = serializers.CharField()
    field_errors = FieldErrorOut(many=True, required=False)
