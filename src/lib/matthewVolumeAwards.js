const { records } = require("../data/awardsRecognition.json");

const awards = records.filter(({ recipient, name, verificationStatus }) =>
  recipient === "Matthew Mulhall" && name === "#1 Agent by Volume" && verificationStatus === "verified"
);
const years = awards.map(({ year }) => year).sort((a, b) => a - b);
const { name, issuer, recipient } = awards[0];
const consecutive = years.every((year, index) => year === years[0] + index);

module.exports = {
  name,
  issuer,
  recipient,
  yearsLabel: new Intl.ListFormat("en-CA", { type: "unit" }).format(years.map(String)).replace(/, (\d+)$/, " & $1"),
  heading: consecutive && years.length === 3 ? name + " — Three Consecutive Years" : name,
  schemaAwards: awards.map(({ name, issuer, year }) => `${name} at ${issuer} (${year})`),
};
