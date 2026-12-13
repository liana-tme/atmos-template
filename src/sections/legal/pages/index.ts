/*
 * All legal pages. To add one: copy a file in this folder, change its slug and text, and list it here.
 * The footer links to them as /legal/<slug>.
 */
import type { LegalPage } from "../content";
import { privacyPolicy } from "./privacy-policy";
import { termsOfService } from "./terms-of-service";

export const legalPages: LegalPage[] = [privacyPolicy, termsOfService];
