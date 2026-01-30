/* 
  companies.tsx
  Synthetic dataset of early stage North American startups.
  All enterprise values are estimated and strictly below 100M USD.
*/

export interface Company {
    id: number;
    name: string;
    country: "United States" | "Canada";
    estimatedEnterpriseValueUSD: number;
    sector: string;
    foundedYear: number;
    employeeCount: number;
    aiReadinessScore: number;
    dataMaturityLevel: number;
    altmanApprovalProbability: number;
  }
  
  const namePrefixes = [
    "Nova", "Vertex", "Signal", "Atlas", "Pioneer", "Nimbus", "Vector",
    "Quantum", "Aurora", "Summit", "Keystone", "Ironclad", "Cobalt",
    "BluePeak", "Redwood", "Northstar", "Civic", "Sentinel", "Pulse"
  ];
  
  const nameSuffixes = [
    "Analytics", "Systems", "Labs", "Technologies", "Data",
    "Insights", "Platforms", "AI", "Cloud", "Works", "Logic",
    "Solutions", "Dynamics", "Computing"
  ];
  
  const sectors = [
    "Data Analytics",
    "Enterprise SaaS",
    "Cybersecurity",
    "Fintech",
    "Healthtech",
    "Supply Chain",
    "DevTools",
    "AI Infrastructure",
    "Climate Tech",
    "GovTech"
  ];
  
  function pseudoRandom(seed: number): number {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }
  
  export const companies: Company[] = Array.from({ length: 1000 }, (_, i) => {
    const id = i + 1;
  
    const prefix = namePrefixes[id % namePrefixes.length];
    const suffix = nameSuffixes[id % nameSuffixes.length];
  
    const country = id % 5 === 0 ? "Canada" : "United States";
  
    const estimatedEnterpriseValueUSD =
      Math.floor(pseudoRandom(id) * 90_000_000) + 5_000_000;
  
    return {
      id,
      name: `${prefix} ${suffix}`,
      country,
      estimatedEnterpriseValueUSD,
      sector: sectors[id % sectors.length],
      foundedYear: 2008 + (id % 15),
      employeeCount: 15 + (id % 180),
      aiReadinessScore: Math.round(pseudoRandom(id * 2) * 100),
      dataMaturityLevel: 1 + (id % 5),
      altmanApprovalProbability: Number(
        (pseudoRandom(id * 3) * 0.95).toFixed(2)
      )
    };
  });
  
  export default companies;
  