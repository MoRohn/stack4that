import type { StaticImageData } from "next/image";
import gateway from "./aws-api-gateway.svg";
import bedrock from "./aws-bedrock.svg";
import cloudfront from "./aws-cloudfront.svg";
import dynamodb from "./aws-dynamodb.svg";
import rds from "./aws-rds.svg";
import route53 from "./aws-route53.svg";
import s3 from "./aws-s3.svg";
import secrets from "./aws-secrets-manager.svg";
import ses from "./aws-ses.svg";
import sqs from "./aws-sqs.svg";
import aws from "./aws.svg";
import azure from "./azure-icon.svg";
import chroma from "./chroma.svg";
import docling from "./docling.svg";
import doppler from "./doppler.svg";
import knock from "./knock.svg";
import llamaCpp from "./llama-cpp.svg";
import memcached from "./memcached.svg";
import novu from "./novu.png";
import openai from "./openai-icon.svg";
import partykit from "./partykit.svg";
import powersync from "./powersync.svg";
import seaweedfs from "./seaweedfs.png";
import tokio from "./tokio.jpg";

// Service-specific tiles already include the colored background.
export const serviceTiles = new Map<string, StaticImageData>([
  ["aws-api-gateway", gateway],
  ["amazon-cloudfront", cloudfront],
  ["dynamodb", dynamodb],
  ["amazon-rds", rds],
  ["aws-route-53", route53],
  ["amazon-s3", s3],
  ["aws-secrets-manager", secrets],
  ["amazon-ses", ses],
  ["amazon-sqs", sqs],
]);

// Sites that lack a working favicon or share one with an unrelated host.
export const productMarks = new Map<string, StaticImageData>([
  ["aws", aws],
  ["aws-cdk", aws],
  ["amazon-bedrock", bedrock],
  ["axum", tokio],
  ["azure", azure],
  ["azure-blob-storage", azure],
  ["azure-sql", azure],
  ["azure-openai", azure],
  ["chroma", chroma],
  ["docling", docling],
  ["doppler", doppler],
  ["knock", knock],
  ["llama-cpp", llamaCpp],
  ["memcached", memcached],
  ["novu", novu],
  ["openai", openai],
  ["openai-agents-sdk", openai],
  ["partykit", partykit],
  ["powersync", powersync],
  ["seaweedfs", seaweedfs],
  ["whisper", openai],
]);
