/* Article bodies for the blog (demo content, author Ali Amin). In WordPress these become posts. */
window.ARTICLES = {

  "how-to-read-a-peptide-coa": {
    key: "A certificate only tells you about your vial if its batch number matches the one printed on your vial.",
    body: [
      "<p>A certificate of analysis (COA) is the report a testing laboratory issues for one specific production batch. It is the only document that shows what was actually measured in the vial, rather than what the label promises. Here is how to read one, line by line.</p>",
      "<h2>1. The batch number</h2>",
      "<p>Every vial carries a batch (or lot) number. The certificate must show the same number. A report for a different batch tells you nothing about yours, and a seller who uses one certificate for every batch is not testing every batch.</p>",
      "<h2>2. The laboratory</h2>",
      "<p>Look for the laboratory's own name, address and the date the sample was tested. Independent labs often state an accreditation such as ISO/IEC 17025. A certificate that carries only the seller's logo, with no lab named, is a statement, not a test result.</p>",
      "<h2>3. Purity by HPLC</h2>",
      "<p>High-performance liquid chromatography separates the sample into its components. Purity is reported as the share of the main peak, for example 99.1%. A good certificate includes the chromatogram itself, so you can see the main peak and any smaller impurity peaks.</p>",
      "<h2>4. Identity by mass spectrometry</h2>",
      "<p>Purity alone does not prove the peak is the right molecule. Mass spectrometry measures the molecular mass and compares it with the expected value for the peptide. The two figures should match within the lab's stated tolerance.</p>",
      "<h2>5. Content, or fill</h2>",
      "<p>A vial can be pure and correctly identified and still hold less than the label says. A content (assay) result reports the measured amount of peptide in milligrams, which you can compare with the amount on the label.</p>",
      "<h2>Red flags</h2>",
      "<ul><li>No batch number, or a batch number that does not match your vial</li><li>No laboratory named</li><li>A purity figure with no chromatogram</li><li>The same certificate shown for every batch</li><li>A test date years before the product was sold</li></ul>"
    ]
  },

  "hplc-vs-mass-spec": {
    key: "HPLC answers how pure it is. Mass spec answers whether it is the right molecule. A full report needs both, plus a content figure.",
    body: [
      "<p>Two instruments do most of the work in peptide testing: HPLC and mass spectrometry. They answer different questions, and neither is enough on its own.</p>",
      "<h2>What HPLC measures</h2>",
      "<p>High-performance liquid chromatography pushes the dissolved sample through a packed column. Different molecules travel through it at different speeds, so they leave the column at different times and show up as separate peaks on a chromatogram. Purity is the area of the main peak as a share of all the peaks.</p>",
      "<p>What HPLC does not tell you on its own is what the main peak actually is. A different molecule that happens to leave the column at a similar time could still look like a clean, pure result.</p>",
      "<h2>What mass spectrometry measures</h2>",
      "<p>Mass spectrometry turns molecules into charged particles and measures their mass. Because every peptide sequence has a known molecular weight, a match between the measured and expected mass confirms the identity of the compound.</p>",
      "<p>Mass spectrometry on its own is not a good measure of purity. It confirms that the right molecule is present, not how much of the sample it makes up.</p>",
      "<h2>Why you need both</h2>",
      "<p>Many labs run the two together as LC-MS: the chromatography separates the sample and the mass spectrometer identifies each peak. Together they show that the vial contains the right molecule, and how pure it is.</p>",
      "<h2>What neither test covers</h2>",
      "<ul><li><strong>Fill:</strong> the amount of peptide in the vial needs a separate content assay.</li><li><strong>Contaminants:</strong> endotoxin, heavy metals and sterility are separate tests again.</li></ul>"
    ]
  },

  "one-two-three-receptors": {
    key: "Semaglutide acts on one receptor, tirzepatide on two, retatrutide on three. The informal “GLP-2” and “GLP-3” labels are shorthand for that count, not official names.",
    body: [
      "<p>Semaglutide, tirzepatide and retatrutide belong to the incretin family, compounds modelled on hormones the gut releases after a meal. The simplest way to tell them apart is by how many hormone receptors each one activates.</p>",
      "<h2>One receptor: semaglutide</h2>",
      "<p>Semaglutide is a GLP-1 receptor agonist. It activates a single receptor, the one for glucagon-like peptide-1. It is the active ingredient of several approved prescription medicines.</p>",
      "<h2>Two receptors: tirzepatide</h2>",
      "<p>Tirzepatide is a dual agonist. It activates both the GIP (glucose-dependent insulinotropic polypeptide) receptor and the GLP-1 receptor. It is also the active ingredient of approved prescription medicines.</p>",
      "<h2>Three receptors: retatrutide</h2>",
      "<p>Retatrutide is a triple agonist, acting on the GIP, GLP-1 and glucagon receptors. It is an investigational compound that is still being studied in clinical trials and is not approved for medical use.</p>",
      "<h2>A note on the nicknames</h2>",
      "<p>Online, the three are often called “GLP-1”, “GLP-2” and “GLP-3”. Only the first is accurate. GLP-2 is a separate natural hormone with different effects, and there is no hormone called GLP-3. The nicknames simply count receptors, so it is clearer to use the compound names.</p>",
      "<h2>Why testing matters more for these</h2>",
      "<p>These are long peptides with modified side chains, which makes them harder to make cleanly than short peptides. Mass spectrometry identity checks and a measured content figure are especially useful here.</p>"
    ]
  },

  "lyophilised-peptides-storage": {
    key: "Keep the powder cold, dry and dark; let the vial reach room temperature before opening; swirl, never shake.",
    body: [
      "<p>Research peptides are usually supplied as a lyophilised (freeze-dried) powder. Freeze-drying removes water so the peptide stays stable in storage far longer than it would in solution. Handled well, it stays that way until the lab needs it.</p>",
      "<h2>Storing the powder</h2>",
      "<ul><li>Keep unopened vials cold, ideally refrigerated or frozen as the supplier recommends.</li><li>Keep them dry and away from light; the original box helps with both.</li><li>Before opening, let a cold vial reach room temperature, so moisture from the air does not condense inside.</li></ul>",
      "<h2>Reconstituting</h2>",
      "<p>Lyophilised peptides are reconstituted with a sterile diluent, most often bacteriostatic water (sterile water with 0.9% benzyl alcohol, which slows microbial growth after the vial is opened).</p>",
      "<ul><li>Wipe the stopper with alcohol and let it dry.</li><li>Add the diluent slowly, running it down the inside wall of the vial rather than onto the powder.</li><li>Swirl gently until dissolved. Do not shake: foaming and shear can damage peptide chains.</li><li>Write the date of reconstitution on the vial.</li></ul>",
      "<h2>After reconstitution</h2>",
      "<p>A peptide in solution is much less stable than the dry powder. Keep reconstituted vials refrigerated, protect them from light, and avoid repeated freezing and thawing. Stability varies by peptide, so follow the supplier's guidance for each compound.</p>",
      "<p><em>For laboratory research use only.</em></p>"
    ]
  }
};
