import SeoHead from "../seo/SeoHead.jsx";

export default function About() {
  return (
    <article className="page guide">
      <SeoHead title="About These Calculators and Their Method | TryAtLabs" description="How TryAtLabs money calculators work, what they leave out, where the opening rates come from and how your figures are handled." path="/about" />
      <h1>About these calculators</h1>
      <p>TryAtLabs makes free tools for everyday tasks. We built these calculators to be quick, to show their working and to avoid asking for your phone number.</p>
      <h2>How results are worked out</h2>
      <p>Each page lists its formula. We checked the formulas against known results, such as a 20-year loan whose repaid parts add up to the original loan. Amounts are rounded only when they are shown, except on the GST and discount pages, which show two decimal places.</p>
      <h2>What is left out</h2>
      <ul>
        <li>Loan fees, insurance and penalties.</li>
        <li>Tax on interest or investment gains.</li>
        <li>Changes in interest rates. Every calculation uses one steady rate.</li>
        <li>Your bank’s own rounding and day-counting rules.</li>
      </ul>
      <h2>Opening rates</h2>
      <p>The numbers in the boxes when a page opens are examples, not offers. PPF starts at 7.1%, the rate for October to December 2026. GST rates follow the change of 22 September 2025. Please check official sources before you decide, because rates can change after a page is written.</p>
      <h2>Your figures</h2>
      <p>Calculations happen in your browser, and the amounts you type are not sent to us. Your currency choice is saved on your device. The website uses Google Analytics and Google ads, as explained in our <a href="https://tryatlabs.com/privacy">privacy policy</a>.</p>
      <h2>Not advice</h2>
      <p>These pages are for learning and planning. They do not know your full situation. For a large loan or investment, speak to your bank or a registered adviser.</p>
      <h2>Found a mistake?</h2>
      <p>Write to <a href="mailto:tryatlabs@gmail.com">tryatlabs@gmail.com</a> with the calculator’s name and the numbers you entered.</p>
    </article>
  );
}
