export const productsCatalog = [
{
  slug: "double-coupler",
  model: "/assets/products/double_coupler.glb",
  titleKey: "products.catalog.doubleCoupler.title",
  descKey: "products.catalog.doubleCoupler.desc",
orbit: "0.605rad 1.473rad 0.661m",
target: "0.001m -0.099m -0.043m",
  specsKeys: [
  "products3d.items.doubleCoupler.specs.0",
  "products3d.items.doubleCoupler.specs.1",
  "products3d.items.doubleCoupler.specs.2",
],

  locked: true,
},
{
  slug: "swivel-coupler",
  model: "/assets/products/swivel_coupler.glb",
  titleKey: "products.catalog.swivelCoupler.title",
  descKey: "products.catalog.swivelCoupler.desc",
orbit: "-0.196rad 1.222rad 0.765m",
target: "0.033m -0.066m 0.009m",


  specsKeys: [
  "products3d.items.swivelCoupler.specs.0",
  "products3d.items.swivelCoupler.specs.1",
  "products3d.items.swivelCoupler.specs.2",
],

  locked: true
},
{
  slug: "half-coupler",
  model: "/assets/products/half_coupler.glb",
  titleKey: "products.catalog.halfCoupler.title",
  descKey: "products.catalog.halfCoupler.desc",
orbit: "0.000rad 1.222rad 0.550m",
target: "-0.137m 0.005m 0.000m",


  specsKeys: [
  "products3d.items.halfCoupler.specs.0",
  "products3d.items.halfCoupler.specs.1",
  "products3d.items.halfCoupler.specs.2",
],
  locked: true
},
  
{
  slug: "joint-coupler",
  model: "/assets/products/joint_coupler.glb",
  titleKey: "products.catalog.jointCoupler.title",
  descKey: "products.catalog.jointCoupler.desc",
orbit: "0.046rad 1.222rad 0.600m",
target: "-0.160m 0.009m -0.014m",

specsKeys: [
  "products3d.items.jointCoupler.specs.0",
  "products3d.items.jointCoupler.specs.1",
  "products3d.items.jointCoupler.specs.2",
],
  locked: true
},

{
  slug: "h-frame",
  model: "/assets/products/h_frame.glb",
  titleKey: "products.catalog.hFrame.title",
  descKey: "products.catalog.hFrame.desc",
  orbit: "-0.158rad 1.222rad 8.509m",
  target: "0.483m 0.474m -0.800m",

  specsKeys: [
  "products3d.items.hFrame.specs.0",
  "products3d.items.hFrame.specs.1",
  "products3d.items.hFrame.specs.2",
],
  locked: true
},

{
  slug: "stirrup-head",
  model: "/assets/products/stirrup_head.glb",
  titleKey: "products.catalog.stirrupHead.title",
  descKey: "products.catalog.stirrupHead.desc",
  orbit: "0.000rad 1.222rad 9.194m",
  target: "-0.018m 0.481m -0.018m",

  specsKeys: [
  "products3d.items.stirrupHead.specs.0",
  "products3d.items.stirrupHead.specs.1",
  "products3d.items.stirrupHead.specs.2",
],
  locked: true
},

]

export const getProducts = () => productsCatalog

export const findProductBySlug = (slug) => productsCatalog.find((p) => p.slug === slug)
