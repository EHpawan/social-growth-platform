from enum import StrEnum


class Role(StrEnum):
    CUSTOMER = "customer"
    RESELLER = "reseller"
    PROVIDER = "provider"
    ADMIN = "admin"
