import WalletCard from '../components/WalletCard';
import PaymentMethodCard from '../components/PaymentMethodCard';
import { CreditCardIcon, BankCardIcon, BankIcon, CheckIcon } from '../components/Icons';
import TransactionsTable from '../components/TransactionsTable';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Claims Wallet Max</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Access your funds instantly and choose how you want to receive your payment. Enhanced features with maximum flexibility.
        </p>
      </div>
      
      <WalletCard claimNumber="M-2026-0078" balance={4750} />

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Select Payment Method</h2>
        <div className="space-y-4">
          <PaymentMethodCard
            icon={<CreditCardIcon />}
            title="Virtual Mastercard"
            description="Get instant access to funds with a virtual Mastercard that can be used online or added to your mobile wallet."
            isInstant
          />
          <PaymentMethodCard
            icon={<BankCardIcon />}
            title="Direct to Visa/Mastercard"
            description="Send money to your existing credit or debit card."
            timing="10-30 minutes"
          />
          <PaymentMethodCard
            icon={<BankIcon />}
            title="ACH to Bank"
            description="Transfer directly to your bank account."
            timing="1-3 business days"
          />
          <PaymentMethodCard
            icon={<CheckIcon />}
            title="eCheck"
            description="Traditional check sent to your mailing address."
            timing="5-7 business days"
          />
        </div>
      </div>

      <TransactionsTable
        transactions={[
          {
            date: '2024-03-15',
            description: 'Home Depot Purchase',
            amount: 250.00,
            status: 'Completed',
            method: 'Virtual Card'
          },
          {
            date: '2024-03-14',
            description: 'Lowes Hardware',
            amount: 175.50,
            status: 'Completed',
            method: 'Virtual Card'
          },
          {
            date: '2024-03-13',
            description: 'Claim Payment',
            amount: 5000.00,
            status: 'Completed',
            method: 'Deposit'
          }
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 mb-8">
        <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
            <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold mb-2">Secure Access</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Bank-grade security protecting your virtual card details</p>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
            <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold mb-2">Global Acceptance</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Use your virtual card anywhere Mastercard is accepted</p>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
            <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold mb-2">Real-time Updates</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Track transactions and balance updates instantly</p>
        </div>
      </div>

      <footer className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8 pb-8">
        <p className="mb-4">Juice is not a bank. Banking services are provided by First Century Bank who is a Member FDIC. Your virtual card is a licensed from Mastercard International.</p>
        <div className="flex justify-center space-x-4">
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">Privacy Policy</a>
          <span>|</span>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">Terms of Service</a>
          <span>|</span>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">Cookie Policy</a>
          <span>|</span>
          <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">Sitemap</a>
        </div>
        <p className="mt-4">For customer service please call Juice (855) 997-2014</p>
        <p className="mt-2">© 2025 Juice Financial. All rights reserved. Juice Insurance • LLC</p>
      </footer>
    </div>
  );
}
