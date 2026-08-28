import { auditData, type PeopleQuality } from "./audit";

const byClass = (quality: PeopleQuality[], classification: PeopleQuality["classification"]): string[] =>
  quality.filter((record) => record.classification === classification).map((record) => record.id);

export const peopleEditorialReport = () => {
  const audit = auditData();
  const verified = byClass(audit.peopleQuality, "VERIFIED");
  const needsReview = audit.peopleQuality.filter((record) => record.classification === "NEEDS_REVIEW");
  const insufficient = audit.peopleQuality.filter((record) => record.classification === "INSUFFICIENT_DATA");
  return {
    totalPeople: audit.peopleQuality.length,
    verified,
    needsReview,
    insufficient,
    missingWikipedia: audit.missingWikipedia.filter((id) => audit.peopleQuality.some((record) => record.id === id)),
    missingAuthoritativeSource: audit.missingAuthoritativeSources.filter((id) => audit.peopleQuality.some((record) => record.id === id)),
    brokenRelationships: audit.brokenRelationships,
    duplicateIds: audit.duplicateIds,
    suspiciousDefaults: audit.suspiciousDefaults,
    manualReview: audit.manualReview,
  };
};
