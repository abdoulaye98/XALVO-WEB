/** Values posted as `helpTopics` checkboxes; labels come from `services.*` translations */
export const CONTACT_HELP_TOPICS = [
  "brandIdentity",
  "graphicDesign",
  "socialMediaDesign",
  "webDesign",
  "uiUxDesign",
  "pluginDevelopment",
] as const;

export type ContactHelpTopic = (typeof CONTACT_HELP_TOPICS)[number];

export function isContactHelpTopic(v: unknown): v is ContactHelpTopic {
  return (
    typeof v === "string" && (CONTACT_HELP_TOPICS as readonly string[]).includes(v)
  );
}
