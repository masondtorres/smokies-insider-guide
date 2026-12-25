import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createListingContact, listingDraft, type ListingRequest } from "./listing-request";
import { validateContactInput, buildContactEmailHtml } from "./contact";
const sample: ListingRequest = {name:"Sample Representative",email:"sample@example.test",businessName:"Example Lodging",category:"Lodging or cabin",town:"Townsend",website:"https://example.test/business",role:"Manager",description:"Visitor description <safe>",photoCredit:"Photo link https://example.test/photo; credit Example",permission:true,hpWebsite:""};
describe("listing intake",()=>{
  it("retains all listing facts and consent in existing API message and fallback",()=>{
    const result=createListingContact(sample);
    assert.equal(result.ok,true); if(!result.ok)return;
    const validated=validateContactInput(result.payload);assert.equal(validated.ok,true);if(!validated.ok)return;
    assert.equal(validated.data.reason,"Business listing request");
    for(const value of [sample.town,sample.website,sample.role,sample.category,sample.photoCredit,"Requester confirmed authority"])assert.ok(validated.data.message.includes(value));
    const html=buildContactEmailHtml(validated.data);
    assert.ok(html.includes("&lt;safe&gt;"));assert.ok(!html.includes("<safe>"));
    const draft=listingDraft(result.payload);assert.ok(draft.startsWith("mailto:masondanieltorres@gmail.com?"));assert.ok(decodeURIComponent(draft).includes(sample.photoCredit));
  });
  it("rejects missing authority, invalid website protocol, category, or required fields",()=>{
    for(const [input,error] of [[{...sample,permission:false},"permission"],[{...sample,website:"javascript:alert(1)"},"website"],[{...sample,category:"fake"},"category"],[{...sample,businessName:""},"required"]] as const)assert.deepEqual(createListingContact(input),{ok:false,error});
  });
  it("rejects embedded website credentials and oversized field",()=>{
    assert.deepEqual(createListingContact({...sample,website:"https://user:password@example.test"}),{ok:false,error:"website"});
    assert.deepEqual(createListingContact({...sample,description:"x".repeat(2001)}),{ok:false,error:"length"});
  });
  it("accepts Spanish user-supplied details without changing standard category",()=>{
    const r=createListingContact({...sample,description:"Un lugar para visitantes",role:"Representante"});assert.ok(r.ok);if(r.ok)assert.ok(r.payload.message.includes("Un lugar para visitantes"));
  });
});
