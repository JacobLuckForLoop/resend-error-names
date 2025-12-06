import { Resend } from "resend";
import { ErrorResponse } from "resend";
import { React } from "react"

type errorNames = ErrorResponse["name"];

let errorName: errorNames = "monthly_quota_exceeded";
errorName = "daily_quota_exceeded";
errorName = "invalid_attachment";
errorName = "security_error";
errorName = "restricted_api_key";
errorName = "invalid_attachment"