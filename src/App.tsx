import React, { useState, useEffect } from 'react';
import {
  AppRoute,
  CustomerProfile,
  FinancingPurpose,
  LoanApplication,
  ApplicationStage,
} from './types';
import {
  SAMPLE_CUSTOMERS,
  INITIAL_APPLICATIONS,
} from './data/sampleCustomers';
import { AppLayout } from './components/layout/AppLayout';
import { WelcomeView } from './views/WelcomeView';
import { DashboardView } from './views/DashboardView';
import { VerifyView } from './views/VerifyView';
import { EligibilityView } from './views/EligibilityView';
import { ConsentView } from './views/ConsentView';
import { OfferView } from './views/OfferView';
import { CustomizeView } from './views/CustomizeView';
import { ApplyView } from './views/ApplyView';
import { ReviewView } from './views/ReviewView';
import { TrackerView } from './views/TrackerView';
import { PracticeLineView } from './views/PracticeLineView';
import { ProfileView } from './views/ProfileView';
import { SupportView } from './views/SupportView';

export default function App() {
  // Authentication & active customer state
  const [isSignedIn, setIsSignedIn] = useState<boolean>(true);
  const [activeCustomer, setActiveCustomer] = useState<CustomerProfile>(() => {
    try {
      const saved = localStorage.getItem('udaan_active_customer_id');
      if (saved) {
        const found = SAMPLE_CUSTOMERS.find((c) => c.id === saved);
        if (found) return found;
      }
    } catch {}
    return SAMPLE_CUSTOMERS[0]; // Dr Ananya Sharma
  });

  // Current navigation route
  const [currentRoute, setCurrentRoute] = useState<AppRoute>('dashboard');

  // Customer loan application records mapped by customer ID
  const [applications, setApplications] = useState<Record<string, LoanApplication>>(() => {
    try {
      const saved = localStorage.getItem('udaan_applications_map');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {}
    return INITIAL_APPLICATIONS;
  });

  // Active in-progress loan journey state
  const [selectedPurpose, setSelectedPurpose] = useState<FinancingPurpose>('Medical Equipment');
  const [journeyAmount, setJourneyAmount] = useState<number>(1800000);
  const [journeyTenure, setJourneyTenure] = useState<number>(48);
  const [applicationDraft, setApplicationDraft] = useState<Partial<LoanApplication>>({});

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('udaan_active_customer_id', activeCustomer.id);
    } catch {}
  }, [activeCustomer]);

  useEffect(() => {
    try {
      localStorage.setItem('udaan_applications_map', JSON.stringify(applications));
    } catch {}
  }, [applications]);

  // Handlers for customer switching
  const handleSwitchCustomer = (customer: CustomerProfile) => {
    setActiveCustomer(customer);
    // If the customer has an existing application, prefill journey amounts
    const existing = applications[customer.id];
    if (existing) {
      setJourneyAmount(existing.requestedAmount);
      setJourneyTenure(existing.tenureMonths);
      setSelectedPurpose(existing.purpose);
    } else {
      setJourneyAmount(1800000);
      setJourneyTenure(48);
    }
  };

  const handleSignIn = (customer: CustomerProfile) => {
    handleSwitchCustomer(customer);
    setIsSignedIn(true);
    setCurrentRoute('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignOut = () => {
    setIsSignedIn(false);
    setCurrentRoute('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateCustomer = (updatedFields: Partial<CustomerProfile>) => {
    setActiveCustomer((prev) => ({ ...prev, ...updatedFields }));
  };

  const handleUpdateApplicationStage = (newStage: ApplicationStage) => {
    setApplications((prev) => {
      const current = prev[activeCustomer.id];
      if (!current) return prev;
      return {
        ...prev,
        [activeCustomer.id]: {
          ...current,
          stage: newStage,
        },
      };
    });
  };

  const handleSubmitNewApplication = (finalRecord: LoanApplication) => {
    setApplications((prev) => ({
      ...prev,
      [activeCustomer.id]: finalRecord,
    }));
    setCurrentRoute('track');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render content based on current route
  const renderContent = () => {
    const currentApplication = applications[activeCustomer.id];

    switch (currentRoute) {
      case 'dashboard':
        return (
          <DashboardView
            customer={activeCustomer}
            application={currentApplication}
            onNavigate={(route) => {
              setCurrentRoute(route);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectFinancingPurpose={(purpose) => {
              setSelectedPurpose(purpose);
            }}
          />
        );

      case 'verify':
        return (
          <VerifyView
            customer={activeCustomer}
            onUpdateCustomer={handleUpdateCustomer}
            onContinue={() => {
              setCurrentRoute('eligibility');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBack={() => {
              setCurrentRoute('dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );

      case 'eligibility':
        return (
          <EligibilityView
            customer={activeCustomer}
            initialPurpose={selectedPurpose}
            onContinue={(data) => {
              setSelectedPurpose(data.purpose);
              setJourneyAmount(data.borrowAmount);
              setCurrentRoute('consent');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBack={() => {
              setCurrentRoute('verify');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );

      case 'consent':
        return (
          <ConsentView
            onContinue={() => {
              setCurrentRoute('offer');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBack={() => {
              setCurrentRoute('eligibility');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );

      case 'offer':
        return (
          <OfferView
            customer={activeCustomer}
            purpose={selectedPurpose}
            indicativeAmount={journeyAmount}
            onCustomize={() => {
              setCurrentRoute('customize');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onReviewDetails={() => {
              setApplicationDraft({
                requestedAmount: journeyAmount,
                tenureMonths: journeyTenure,
                purpose: selectedPurpose,
              });
              setCurrentRoute('apply');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBack={() => {
              setCurrentRoute('consent');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );

      case 'customize':
        return (
          <CustomizeView
            initialAmount={journeyAmount}
            initialTenure={journeyTenure}
            onContinue={(customized) => {
              setJourneyAmount(customized.amount);
              setJourneyTenure(customized.tenureMonths);
              setApplicationDraft({
                requestedAmount: customized.amount,
                tenureMonths: customized.tenureMonths,
                purpose: selectedPurpose,
                annualInterestRate: customized.rate,
              });
              setCurrentRoute('apply');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBack={() => {
              setCurrentRoute('offer');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );

      case 'apply':
        return (
          <ApplyView
            customer={activeCustomer}
            purpose={selectedPurpose}
            loanAmount={journeyAmount}
            tenureMonths={journeyTenure}
            onSaveAndProceed={(data) => {
              setApplicationDraft((prev) => ({ ...prev, ...data }));
              setCurrentRoute('review');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBack={() => {
              setCurrentRoute('customize');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );

      case 'review':
        return (
          <ReviewView
            customer={activeCustomer}
            applicationData={{
              requestedAmount: journeyAmount,
              tenureMonths: journeyTenure,
              purpose: selectedPurpose,
              ...applicationDraft,
            }}
            onSubmitApplication={handleSubmitNewApplication}
            onBack={() => {
              setCurrentRoute('apply');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );

      case 'track':
        return (
          <TrackerView
            application={
              currentApplication || {
                id: 'UDAAN-2026-MED-8492',
                customerId: activeCustomer.id,
                purpose: selectedPurpose,
                requestedAmount: journeyAmount,
                tenureMonths: journeyTenure,
                annualInterestRate: 12.25,
                monthlyEmi: 47624,
                processingFee: 21240,
                totalRepayment: 2285952,
                apr: 12.82,
                stage: 'credit_assessment',
                submittedAt: 'Today',
                preferredRepaymentDate: 5,
                disbursementPreference: 'vendor_direct',
                documents: [],
              }
            }
            customer={activeCustomer}
            onUpdateStage={handleUpdateApplicationStage}
            onNavigate={(route) => {
              setCurrentRoute(route);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );

      case 'practice-line':
        return <PracticeLineView customer={activeCustomer} />;

      case 'profile':
        return (
          <ProfileView
            customer={activeCustomer}
            application={currentApplication}
            onUpdateCustomer={handleUpdateCustomer}
            onNavigate={(route) => {
              setCurrentRoute(route);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );

      case 'support':
        return <SupportView />;

      default:
        return null;
    }
  };

  // If not signed in or on welcome route, show the WelcomeView
  if (!isSignedIn || currentRoute === 'welcome') {
    return (
      <WelcomeView
        onSignIn={handleSignIn}
        onExploreFinancing={() => {
          setIsSignedIn(true);
          setCurrentRoute('customize');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <AppLayout
      currentRoute={currentRoute}
      onNavigate={(route) => {
        setCurrentRoute(route);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      activeCustomer={activeCustomer}
      onSwitchCustomer={handleSwitchCustomer}
      onSignOut={handleSignOut}
    >
      {renderContent()}
    </AppLayout>
  );
}
