import { Hono } from 'hono'
import companies, { Company } from "./companies";

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/companies', (c) => {
  return c.json(companies)
})


/*
  Health Check
*/
app.get("/health", c => {
  return c.json({
    status: "ok",
    service: "enterprise-analytics-api",
    runtime: "bun",
    timestamp: new Date().toISOString()
  });
});

/*
  Get all companies with optional filters
*/
app.get("/api/companies", c => {
  let results: Company[] = companies;

  const country = c.req.query("country");
  const sector = c.req.query("sector");
  const minEV = c.req.query("minEV");
  const maxEV = c.req.query("maxEV");
  const minEmployees = c.req.query("minEmployees");
  const maxEmployees = c.req.query("maxEmployees");

  if (country) {
    results = results.filter(
      cpy => cpy.country.toLowerCase() === country.toLowerCase()
    );
  }

  if (sector) {
    results = results.filter(
      cpy => cpy.sector.toLowerCase() === sector.toLowerCase()
    );
  }

  if (minEV) {
    results = results.filter(
      cpy => cpy.estimatedEnterpriseValueUSD >= Number(minEV)
    );
  }

  if (maxEV) {
    results = results.filter(
      cpy => cpy.estimatedEnterpriseValueUSD <= Number(maxEV)
    );
  }

  if (minEmployees) {
    results = results.filter(
      cpy => cpy.employeeCount >= Number(minEmployees)
    );
  }

  if (maxEmployees) {
    results = results.filter(
      cpy => cpy.employeeCount <= Number(maxEmployees)
    );
  }

  return c.json({
    count: results.length,
    data: results
  });
});

/*
  Get company by ID
*/
app.get("/api/companies/:id", c => {
  const id = Number(c.req.param("id"));
  const company = companies.find(cpy => cpy.id === id);

  if (!company) {
    return c.json(
      {
        error: "Company not found",
        id
      },
      404
    );
  }

  return c.json(company);
});

/*
  Analytics summary endpoint
*/
app.get("/api/analytics/summary", c => {
  const totalEV = companies.reduce(
    (sum, cpy) => sum + cpy.estimatedEnterpriseValueUSD,
    0
  );

  const averageEV = Math.round(totalEV / companies.length);

  return c.json({
    totalCompanies: companies.length,
    averageEnterpriseValueUSD: averageEV,
    countryBreakdown: {
      unitedStates: companies.filter(cpy => cpy.country === "United States").length,
      canada: companies.filter(cpy => cpy.country === "Canada").length
    }
  });
});



export default app
