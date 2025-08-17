export default function Disclaimer() {
  return (
    <div className="border-t border-neutral-800 bg-neutral-950/40 py-4">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-xs text-neutral-400 space-y-4">
          <p>
            <strong>Risk Disclosure:</strong> Trading and investing in financial markets involves substantial risk of loss and is not suitable for all investors. Past performance is not indicative of future results. No representation is being made that any account will or is likely to achieve profits or losses similar to those discussed. The high degree of leverage can work against you as well as for you. Before deciding to trade or invest, you should carefully consider your investment objectives, level of experience, and risk appetite.
          </p>
          <p>
            <strong>Educational Content:</strong> The content provided on this website is for educational and informational purposes only and should not be construed as investment advice, recommendation, or an offer or solicitation to buy or sell any securities or financial instruments. All information is provided "as is" without warranty of any kind.
          </p>
          <p>
            <strong>No Investment Advice:</strong> The information contained herein does not constitute investment advice or a recommendation to buy or sell any investment products. Users should conduct their own research and consult with qualified financial advisors before making investment decisions.
          </p>
          <p>
            <strong>Third-Party Services:</strong> This platform may provide access to third-party services and content. We are not responsible for the accuracy, completeness, or reliability of any third-party information, and we do not endorse any third-party content or services.
          </p>
          <p>
            <strong>Limitation of Liability:</strong> Under no circumstances shall we be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising out of your use of or inability to use our services, even if we have been advised of the possibility of such damages.
          </p>
          <p className="text-neutral-500">
            © {new Date().getFullYear()} Professional Softwares and Premiums. All rights reserved. The trading of financial instruments involves a high degree of risk and may not be suitable for all investors. Please ensure you fully understand the risks involved.
          </p>
        </div>
      </div>
    </div>
  );
}
