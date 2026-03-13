import { test, expect } from "@playwright/test";

// -----------------------
// Assignment 1 - Create Lead
// -----------------------
test("Create a Lead", async ({ page }) => {

  await page.goto("http://leaftaps.com/opentaps/control/main")

  await page.locator("#username").fill("Demosalesmanager")
  await page.locator("#password").fill("crmsfa")
  await page.locator(".decorativeSubmit").click()

  await page.locator("//a[contains(text(),'CRM/SFA')]").click()
  await page.getByRole('link', { name: 'Leads' }).click()
  await page.getByRole('link', { name: 'Create Lead' }).click()

  await page.locator("#createLeadForm_companyName").fill("Testleaf")
  await page.locator("#createLeadForm_firstName").fill("Amit")
  await page.locator("#createLeadForm_lastName").fill("Rawat")
  await page.locator("#createLeadForm_personalTitle").fill("Mr")
  await page.locator("#createLeadForm_generalProfTitle").fill("QA Engineer")
  await page.locator("#createLeadForm_annualRevenue").fill("1000000")
  await page.locator("#createLeadForm_departmentName").fill("Testing")
  await page.locator("#createLeadForm_primaryPhoneNumber").fill("902992222")

  await page.locator(".smallSubmit").click()

  // Verify created lead details
  const company = await page.locator("#viewLead_companyName_sp").textContent()
  const firstName = await page.locator("#viewLead_firstName_sp").textContent()
  const lastName = await page.locator("#viewLead_lastName_sp").textContent()
  const status = await page.locator("#viewLead_statusId_sp").textContent()

  console.log("Company:", company)
  console.log("First Name:", firstName)
  console.log("Last Name:", lastName)
  console.log("Status:", status)

  const title = await page.title()
  console.log("Page Title:", title)

})


// -----------------------
// Assignment 2 - Edit Lead
// -----------------------
test("Edit a Lead", async ({ page }) => {

  await page.goto("http://leaftaps.com/opentaps/control/main")

  await page.locator("#username").fill("Demosalesmanager")
  await page.locator("#password").fill("crmsfa")
  await page.locator(".decorativeSubmit").click()

  await page.locator("//a[contains(text(),'CRM/SFA')]").click()
  await page.getByRole('link', { name: 'Leads' }).click()
  await page.getByRole('link', { name: 'Find Leads' }).click()

  await page.locator("(//input[@name='firstName'])[3]").fill("Amit")

  await page.getByRole('button', { name: 'Find Leads' }).click()

  await page.waitForTimeout(3000)

  await page.locator("(//a[@class='linktext'])[4]").click()

  await page.locator("//a[text()='Edit']").click()

  await page.locator("#updateLeadForm_companyName").fill("TestLeaft-updated")
  await page.locator("#updateLeadForm_annualRevenue").fill("2000000")
  await page.locator("#updateLeadForm_departmentName").fill("Automation")
  await page.locator("#updateLeadForm_description").fill("Amit description")

  await page.locator("(//input[@class='smallSubmit'])[1]").click()

  // Verify edited details
  const updatedCompany = await page.locator("#viewLead_companyName_sp").textContent()
  const updatedDept = await page.locator("#viewLead_departmentName_sp").textContent()

  console.log("Updated Company:", updatedCompany)
  console.log("Updated Department:", updatedDept)

  const title = await page.title()
  console.log("Page Title:", title)

})


// -----------------------
// Assignment 3 - Create Account in Salesforce
// -----------------------
test("Create new Account in Salesforce", async ({ page }) => {

  await page.goto("https://login.salesforce.com/")

  await page.getByLabel("Username").fill("dilipkumar.rajendran@testleaf.com")
  await page.getByLabel("Password").fill("TestLeaf@2025")

  await page.locator("#Login").click()

  // Verify title and URL
  await expect(page).toHaveTitle(/Salesforce/)
  await expect(page).toHaveURL(/salesforce/)

  await page.locator(".slds-icon-waffle").click()

  await page.getByText("View All").click()

  await page.getByPlaceholder("Search apps or items...").fill("Service")

  await page.locator("(//mark[text()='Service'])[1]").click()

  await page.locator("[title='Accounts']").click()

  await page.getByRole('button', { name: 'New' }).click()

  await page.locator("[name='Name']").fill("Amit Playwright")

  await page.locator("//button[text()='Save']").click()

  // Verify toast message
  await expect(page.locator("//span[contains(@class,'toastMessage')]"))
    .toContainText("Account")

})