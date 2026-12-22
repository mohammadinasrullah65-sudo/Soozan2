import {
  CategoryId,
  ContactPlatform,
  CustomOfferStatus,
  CustomRequestStatus,
  Language,
  PaymentMethodId,
  PaymentStatus,
  ProductStatus,
  ShippingMethodId,
  ShippingStatus,
} from '../types/store';

export interface StoreCopy {
  brandName: string;
  nav: {
    collection: string;
    producers: string;
    story: string;
    contact: string;
    aid: string;
  };
  menu: {
    buttonLabel: string;
    languageLabel: string;
    portalsTitle: string;
    exploreTitle: string;
    accountTitle: string;
    customOrders: string;
    reviewsAndTrust: string;
    reviewsLabel: string;
    payoutsLabel: string;
    backToStore: string;
  };
  bottomNav: {
    buyers: string;
    producers: string;
    customOrder: string;
  };
  sections: {
    buyersTab: string;
    producersTab: string;
    adminTab: string;
    signIn: string;
    signOut: string;
    signedInAs: string;
    myOrdersButton: string;
  };
  langToggleLabel: string;
  bagButton: string;
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaProducer: string;
    imageAlt: string;
    provenance: Array<{
      value: string;
      label: string;
    }>;
  };
  catalog: {
    heading: string;
    subheading: string;
    categories: Record<CategoryId, string>;
    shortCategories: Record<CategoryId, string>;
    addToBag: string;
    addShort: string;
    addedNotice: string;
    viewDetails: string;
    usdSuffix: string;
    emptyCategory: string;
    artisanLabel: string;
    searchPlaceholder: string;
    filterButton: string;
    clearFilters: string;
    sortLabel: string;
    sortNewest: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    favoritesOnly: string;
    favoriteAdd: string;
    favoriteRemove: string;
    noResults: string;
    resultsCount: string;
    marketplaceDivider: string;
  };
  modal: {
    artisanLabel: string;
    originLabel: string;
    materialLabel: string;
    dimensionsLabel: string;
    stockLabel: string;
    availabilityLabel: string;
    close: string;
    prevPhoto: string;
    nextPhoto: string;
    photoThumbnailLabel: string;
    copyLinkButton: string;
    linkCopiedNotice: string;
    shareButton: string;
    shareWhatsappButton: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyText: string;
    browseAction: string;
    subtotal: string;
    shippingNote: string;
    remove: string;
    proceedCheckout: string;
    closeCart: string;
  };
  checkout: {
    title: string;
    subtitle: string;
    backToBag: string;
    authNoticeTitle: string;
    authNoticeText: string;
    authButton: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    whatsappLabel: string;
    whatsappPlaceholder: string;
    countryLabel: string;
    addressLabel: string;
    addressPlaceholder: string;
    shippingMethodLabel: string;
    paymentMethodLabel: string;
    paymentGuideHeading: string;
    bestForLabel: string;
    stepsLabel: string;
    noteLabel: string;
    copyNumberButton: string;
    copiedNotice: string;
    hesabPayAccountLabel: string;
    allGuidesToggleShow: string;
    allGuidesToggleHide: string;
    allGuidesTitle: string;
    paymentOptions: Record<
      PaymentMethodId,
      {
        name: string;
        shortName: string;
        detail: string;
        bestFor: string;
        steps: string[];
        tip: string;
      }
    >;
    shippingOptions: Record<
      ShippingMethodId,
      {
        name: string;
        eta: string;
      }
    >;
    shippingQuotedLabel: string;
    shippingQuotedNote: string;
    orderSummary: string;
    subtotalLabel: string;
    shippingLabel: string;
    totalLabel: string;
    submitOrder: string;
    submitting: string;
    validationError: string;
    countries: string[];
    confirmation: {
      kicker: string;
      title: string;
      message: string;
      orderNumberLabel: string;
      destinationLabel: string;
      carrierLabel: string;
      paymentMethodLabel: string;
      managerContactLabel: string;
      nextStepsTitle: string;
      whatsappFollowup: string;
      continueShopping: string;
    };
  };
  producerPortal: {
    kicker: string;
    title: string;
    subtitle: string;
    optionalGoogleNote: string;
    signInButton: string;
    contactPlatformLabel: string;
    contactPlatforms: Record<ContactPlatform, string>;
    contactHandlePlaceholder: Record<ContactPlatform, string>;
    formTitle: string;
    editTitle: string;
    artisanNameLabel: string;
    artisanWhatsappLabel: string;
    categoryLabel: string;
    nameFaLabel: string;
    nameEnLabel: string;
    originFaLabel: string;
    originEnLabel: string;
    materialFaLabel: string;
    materialEnLabel: string;
    dimensionsLabel: string;
    priceUsdLabel: string;
    wholesaleCostLabel: string;
    stockCountLabel: string;
    availabilityLabel: string;
    craftNoteFaLabel: string;
    craftNoteEnLabel: string;
    fullStoryFaLabel: string;
    fullStoryEnLabel: string;
    imageLabel: string;
    uploadPhotoButton: string;
    imageUrlPlaceholder: string;
    galleryLabel: string;
    addGalleryPhotoButton: string;
    removePhotoLabel: string;
    galleryHint: string;
    galleryLimitNotice: string;
    gallerySizeError: string;
    submitButton: string;
    updateButton: string;
    cancelEditButton: string;
    submitting: string;
    submittedSuccess: string;
    myListingsTitle: string;
    noListingsYet: string;
    editAction: string;
    deleteAction: string;
    statusLabels: Record<ProductStatus, string>;
  };
  adminPortal: {
    kicker: string;
    title: string;
    subtitle: string;
    metrics: {
      published: string;
      pending: string;
      ordersCount: string;
      collectedRevenue: string;
      awaitingPayment: string;
    };
    tabs: {
      orders: string;
      catalog: string;
      customRequests: string;
      trust: string;
      analytics: string;
      settings: string;
    };
    analytics: {
      title: string;
      subtitle: string;
      refreshButton: string;
      loading: string;
      totalVisitsLabel: string;
      uniqueVisitorsLabel: string;
      todayVisitsLabel: string;
      todayUniqueLabel: string;
      pwaInstallsLabel: string;
      activeBuyersLabel: string;
      activeArtisansLabel: string;
      customRequestsCountLabel: string;
      reviewsAndTrustLabel: string;
      languageBreakdownTitle: string;
      deviceBreakdownTitle: string;
      mobileLabel: string;
      desktopLabel: string;
      installedAppLabel: string;
      browserLabel: string;
      recentVisitsTitle: string;
      recentVisitsEmpty: string;
      newVisitorBadge: string;
      returningVisitorBadge: string;
      sampleNote: string;
    };
    seedShowcaseButton: string;
    addNewProductButton: string;
    ordersEmpty: string;
    orderCustomerLabel: string;
    orderAddressLabel: string;
    orderItemsLabel: string;
    paymentMethodLabel: string;
    paymentStatusLabel: string;
    shippingStatusLabel: string;
    shippingCostLabel: string;
    shippingCostHint: string;
    trackingCodeLabel: string;
    adminNotesLabel: string;
    saveOrderButton: string;
    deleteOrderButton: string;
    contactBuyerWhatsapp: string;
    paymentStatuses: Record<PaymentStatus, string>;
    shippingStatuses: Record<ShippingStatus, string>;
    approveButton: string;
    rejectButton: string;
    deleteProductButton: string;
    editProductButton: string;
    privateProducerInfo: string;
    wholesaleLabel: string;
    contactProducerWhatsapp: string;
    settingsTitle: string;
    managerWhatsappLabel: string;
    managerEmailLabel: string;
    hesabPayNumberLabel: string;
    paymentInstructionsEnLabel: string;
    paymentInstructionsFaLabel: string;
    saveSettingsButton: string;
    savedNotice: string;
    customRequestsEmpty: string;
    loadBuyerAndOffersButton: string;
    buyerPrivateContactLabel: string;
    producerOffersLabel: string;
    noOffersYet: string;
    selectOfferButton: string;
    deleteRequestButton: string;
    assignedArtisanLabel: string;
    requestStatusLabel: string;
    saveRequestStatusButton: string;
    reviewsSectionTitle: string;
    payoutSectionTitle: string;
    noReviewsAdmin: string;
    noPayoutsAdmin: string;
    loadArtisanContactButton: string;
    approveTrustButton: string;
    rejectTrustButton: string;
    deleteTrustButton: string;
  };
  customRequests: {
    buyerKicker: string;
    buyerTitle: string;
    buyerSubtitle: string;
    ctaScrollButton: string;
    formTitle: string;
    categoryLabel: string;
    titleLabel: string;
    titlePlaceholder: string;
    dimensionsLabel: string;
    dimensionsPlaceholder: string;
    sizeLabel: string;
    sizePlaceholder: string;
    colorLabel: string;
    colorPlaceholder: string;
    targetDateLabel: string;
    specsLabel: string;
    specsPlaceholder: string;
    budgetLabel: string;
    countryLabel: string;
    referencePhotoLabel: string;
    uploadPhotoButton: string;
    buyerNameLabel: string;
    buyerNamePlaceholder: string;
    buyerWhatsappLabel: string;
    buyerWhatsappPlaceholder: string;
    buyerEmailLabel: string;
    buyerEmailPlaceholder: string;
    submitButton: string;
    submitting: string;
    validationError: string;
    successMessage: string;
    boardTitle: string;
    boardEmpty: string;
    dimensionsPrefix: string;
    sizePrefix: string;
    colorPrefix: string;
    budgetPrefix: string;
    destinationPrefix: string;
    targetDatePrefix: string;
    assignedToPrefix: string;
    producerBoardKicker: string;
    producerBoardTitle: string;
    producerBoardSubtitle: string;
    producerBoardEmpty: string;
    offerButton: string;
    cancelOfferButton: string;
    offerFormTitle: string;
    quotedPriceLabel: string;
    estimatedDaysLabel: string;
    offerNoteLabel: string;
    offerNotePlaceholder: string;
    submitOfferButton: string;
    submittingOffer: string;
    offerSuccessMessage: string;
    offerValidationError: string;
    offerSentBadge: string;
    requestStatuses: Record<CustomRequestStatus, string>;
    offerStatuses: Record<CustomOfferStatus, string>;
  };
  buyerOrders: {
    title: string;
    empty: string;
    close: string;
    trackingLabel: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    body: string;
    pillars: Array<{
      title: string;
      detail: string;
    }>;
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    contactTitle: string;
    dispatchLocation: string;
    emailAddress: string;
    whatsappButton: string;
    shippingTitle: string;
    shippingEmblems: string[];
    copyright: string;
  };
  pwa: {
    installButton: string;
    installIosButton: string;
    iosModalTitle: string;
    iosStep1: string;
    iosStep2: string;
    iosClose: string;
    offlineBanner: string;
  };
  trust: {
    reviewsKicker: string;
    reviewsTitle: string;
    reviewsSubtitle: string;
    averageRatingLabel: string;
    reviewsCountLabel: string;
    noReviewsYet: string;
    writeReviewTitle: string;
    reviewerNameLabel: string;
    reviewerNamePlaceholder: string;
    reviewerCountryLabel: string;
    reviewerCountryPlaceholder: string;
    purchasedCraftLabel: string;
    purchasedCraftPlaceholder: string;
    ratingLabel: string;
    commentLabel: string;
    commentPlaceholder: string;
    submitReviewButton: string;
    submittingReview: string;
    reviewSuccessMessage: string;
    reviewValidationError: string;
    payoutKicker: string;
    payoutTitle: string;
    payoutSubtitle: string;
    payoutMissionBanner: string;
    noPayoutsYet: string;
    verifiedBadge: string;
    postPayoutCta: string;
    producerPayoutKicker: string;
    producerPayoutTitle: string;
    producerPayoutSubtitle: string;
    artisanNameLabel: string;
    artisanLocationLabel: string;
    artisanLocationPlaceholder: string;
    craftItemLabel: string;
    craftItemPlaceholder: string;
    amountNoteLabel: string;
    amountNotePlaceholder: string;
    artisanContactLabel: string;
    confirmationMessageLabel: string;
    confirmationMessagePlaceholder: string;
    submitPayoutButton: string;
    submittingPayout: string;
    payoutSuccessMessage: string;
    payoutValidationError: string;
    myPayoutConfirmationsTitle: string;
    statusLabels: {
      pending: string;
      approved: string;
      rejected: string;
    };
  };
  communityAid: {
    kicker: string;
    title: string;
    subtitle: string;
    pillarsTitle: string;
    pillars: Array<{
      title: string;
      detail: string;
    }>;
    amountTitle: string;
    customAmountLabel: string;
    customAmountPlaceholder: string;
    anyAmountHint: string;
    methodsTitle: string;
    methodsSubtitle: string;
    hesabPayTitle: string;
    hesabPaySubtitle: string;
    hesabPaySteps: string[];
    whatsappTitle: string;
    whatsappSubtitle: string;
    whatsappSteps: string[];
    whatsappButton: string;
    transferTitle: string;
    transferSubtitle: string;
    transferSteps: string[];
    transparencyTitle: string;
    transparencyBody: string;
    accountLabel: string;
    copyButton: string;
    copiedNotice: string;
    whatsappMessagePrefix: string;
    whatsappMessageGeneral: string;
    optionalAmountLabel: string;
  };
  security: {
    antiScamTitle: string;
    antiScamBody: string;
    officialWhatsappLabel: string;
    officialHesabPayLabel: string;
    neverShareCodeNote: string;
  };
}

export const TRANSLATIONS: Record<Language, StoreCopy> = {
  en: {
    brandName: 'Soozan',
    nav: {
      collection: 'Buyers Store',
      producers: 'Producers Portal',
      story: 'Our Story',
      contact: 'Contact',
      aid: 'Help Families',
    },
    menu: {
      buttonLabel: 'Menu',
      languageLabel: 'Language',
      portalsTitle: 'Switch Workspace',
      exploreTitle: 'Store Sections',
      accountTitle: 'Account & App',
      customOrders: 'Custom Craft Orders',
      reviewsAndTrust: 'Reviews & Artisan Payouts',
      reviewsLabel: 'Customer Reviews',
      payoutsLabel: 'Artisan Payout Proof',
      backToStore: 'Back to Buyers Store',
    },
    bottomNav: {
      buyers: 'Buyers',
      producers: 'Producers',
      customOrder: 'Custom Order',
    },
    sections: {
      buyersTab: 'Buyers & Shop',
      producersTab: 'Artisans & Producers',
      adminTab: 'Manager Console',
      signIn: 'Sign In',
      signOut: 'Sign Out',
      signedInAs: 'Signed in:',
      myOrdersButton: 'My Orders',
    },
    langToggleLabel: 'English',
    bagButton: 'Bag',
    hero: {
      kicker: 'Kabul · Herat · Badakhshan',
      headline: 'Authentic Afghan Handicrafts, Delivered Worldwide',
      subheadline:
        'Heirloom hand-knotted carpets, fine Khamak-dozi silk embroidery, Badakhshan lapis lazuli jewelry, and Istalif stoneware—curated directly from master Afghan artisans and delivered worldwide under Soozan management.',
      ctaPrimary: 'Explore Collection',
      ctaProducer: 'Submit Craft (Producers)',
      imageAlt:
        'Curated Afghan handicrafts including a handwoven lapis carpet, Badakhshan lapis silver necklace, Kandahari gold embroidery, and Istalif ceramic pitcher',
      provenance: [
        { value: '100%', label: 'Handmade Origin Certified' },
        { value: '140+', label: 'Women Artisans Supported' },
        { value: '45+', label: 'Countries Reached' },
        { value: '4–7 Days', label: 'Insured DHL Worldwide' },
      ],
    },
    catalog: {
      heading: 'Popular Pieces',
      subheading:
        'Every piece is reviewed by the Soozan atelier, crafted with natural materials, and dispatched internationally with insured tracking.',
      categories: {
        all: 'All Pieces',
        carpets: 'Handwoven Carpets & Kilims',
        embroidery: 'Embroidery & Traditional Attire',
        jewelry: 'Silver & Lapis Lazuli Jewelry',
        pottery: 'Pottery & Woodcraft',
      },
      shortCategories: {
        all: 'All',
        carpets: 'Carpets',
        embroidery: 'Embroidery',
        jewelry: 'Jewelry',
        pottery: 'Pottery',
      },
      addToBag: 'Add to Bag',
      addShort: 'Add',
      addedNotice: 'Added',
      viewDetails: 'Details',
      usdSuffix: 'USD',
      emptyCategory: 'No approved pieces currently listed in this category.',
      artisanLabel: 'Crafted by',
      searchPlaceholder: 'Search Afghan handicrafts...',
      filterButton: 'Filter & Sort',
      clearFilters: 'Clear filters',
      sortLabel: 'Sort by',
      sortNewest: 'Newest',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      favoritesOnly: 'Favorites only',
      favoriteAdd: 'Save to favorites',
      favoriteRemove: 'Remove from favorites',
      noResults: 'No crafts match your search or filters.',
      resultsCount: 'pieces',
      marketplaceDivider: 'Soozan · Afghan Handicrafts Marketplace',
    },
    modal: {
      artisanLabel: 'Artisan / Workshop',
      originLabel: 'Region of Origin',
      materialLabel: 'Materials & Technique',
      dimensionsLabel: 'Dimensions',
      stockLabel: 'Available Stock',
      availabilityLabel: 'Availability',
      close: 'Close',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      photoThumbnailLabel: 'Photo',
      copyLinkButton: 'Copy direct link',
      linkCopiedNotice: 'Link copied',
      shareButton: 'Share',
      shareWhatsappButton: 'WhatsApp',
    },
    cart: {
      title: 'Shopping Bag',
      emptyTitle: 'Your bag is currently empty',
      emptyText:
        'Discover hand-knotted carpets, silk embroidery, and heirloom lapis lazuli pieces crafted across Afghanistan.',
      browseAction: 'Browse Collection',
      subtotal: 'Subtotal',
      shippingNote: 'International shipping cost is selected at checkout.',
      remove: 'Remove',
      proceedCheckout: 'Proceed to Checkout',
      closeCart: 'Close bag',
    },
    checkout: {
      title: 'International Order & Dispatch',
      subtitle: 'All payments and insured global shipments are coordinated directly by the Soozan Manager.',
      backToBag: 'Back to Bag',
      authNoticeTitle: 'Verify Buyer Account',
      authNoticeText:
        'Sign in with Google to submit your international order securely and track payment verification and DHL dispatch updates.',
      authButton: 'Continue with Google',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Layla Mansoor',
      emailLabel: 'Email Address',
      emailPlaceholder: 'layla@example.com',
      whatsappLabel: 'WhatsApp Number',
      whatsappPlaceholder: '+44 7700 900123',
      countryLabel: 'Destination Country',
      addressLabel: 'Detailed Postal Address & Postal Code',
      addressPlaceholder: 'Street, apartment, city, state/province, postal code',
      shippingMethodLabel: 'International Shipping Method',
      paymentMethodLabel: 'Payment Method & Complete Guide',
      paymentGuideHeading: 'Step-by-step instructions for selected method',
      bestForLabel: 'Best for',
      stepsLabel: 'How to pay',
      noteLabel: 'Important note',
      copyNumberButton: 'Copy number',
      copiedNotice: 'Copied',
      hesabPayAccountLabel: 'HesabPay Account Number',
      allGuidesToggleShow: 'View complete guide for all 3 payment methods',
      allGuidesToggleHide: 'Hide full payment methods guide',
      allGuidesTitle: 'Complete Guide for Every Payment Method',
      paymentOptions: {
        hesabpay: {
          name: 'HesabPay Wallet (0764961324)',
          shortName: 'HesabPay',
          detail: 'Fast, direct transfer to the official Soozan HesabPay account',
          bestFor: 'Buyers inside Afghanistan or anyone holding an active HesabPay mobile wallet.',
          steps: [
            'Place your order here first to receive your Order Reference code (e.g., SZN-12345).',
            'Open the HesabPay app on your phone and choose Send Money / Transfer.',
            'Enter the official Soozan HesabPay number (0764961324) and confirm the recipient name with the manager if unsure.',
            'Send the exact order amount, save a screenshot or transaction ID, and send it with your Order Reference to WhatsApp (+93764961324) so we confirm and prepare dispatch immediately.',
          ],
          tip: 'Double-check every digit (0764961324) before confirming transfer. Always keep your payment screenshot until DHL tracking is issued.',
        },
        whatsapp_deposit: {
          name: 'Direct Payment via Manager WhatsApp (+93764961324)',
          shortName: 'Manager WhatsApp',
          detail: 'Receive verified invoice & tailored payment options directly from the Soozan manager',
          bestFor: 'International buyers who prefer personal guidance, currency conversion help, or choosing the easiest local transfer option.',
          steps: [
            'Complete your shipping details and submit the order to generate your Order Reference code.',
            'Tap the "Send Order to Manager on WhatsApp" button on the confirmation screen.',
            'The manager replies with a verified final invoice, exchange rate if needed, and the safest payment route for your country.',
            'Share your transfer receipt in the same WhatsApp chat to unlock packaging and insured dispatch updates.',
          ],
          tip: 'Only trust payment instructions sent from the official Soozan manager number (+93764961324).',
        },
        direct_transfer: {
          name: 'International Bank Wire / Remittance (Sarafi / Hawala)',
          shortName: 'Bank Wire / Remittance',
          detail: 'Manager provides IBAN / SWIFT or trusted Sarafi remittance details upon order confirmation',
          bestFor: 'Larger orders (carpets, bulk sets) or international buyers in Europe, North America, Gulf countries, and Australia.',
          steps: [
            'Submit your order with your full postal address and WhatsApp number to reserve your pieces.',
            'The manager sends verified bank wire (IBAN/SWIFT) or licensed remittance/Sarafi instructions matching your region.',
            'Complete the transfer and include your Order Reference code in the payment note or ask for the transfer code (MTCN / Hawala token).',
            'Send the bank receipt or remittance code via WhatsApp (+93764961324). Once funds clear, your order enters insured packing and dispatch.',
          ],
          tip: 'If paying via remittance/Sarafi, never share the payout code publicly—only send it directly to the official manager WhatsApp.',
        },
      },
      shippingOptions: {
        dhl_express: {
          name: 'DHL Express Worldwide',
          eta: '4–7 business days · Rate confirmed by manager with carrier',
        },
        air_freight: {
          name: 'Registered Air Mail / Aramex',
          eta: '10–14 business days · Rate confirmed by manager with carrier',
        },
      },
      shippingQuotedLabel: 'Set by manager',
      shippingQuotedNote:
        'Final shipping cost is determined by the Soozan manager based on destination, package weight, and the agreed rate with the shipping company.',
      orderSummary: 'Order Summary',
      subtotalLabel: 'Subtotal',
      shippingLabel: 'International Shipping',
      totalLabel: 'Products Total (Excl. Shipping)',
      submitOrder: 'Confirm International Order',
      submitting: 'Submitting Order...',
      validationError: 'Please complete all required international delivery fields.',
      countries: [
        'United States',
        'United Kingdom',
        'Germany',
        'Canada',
        'Australia',
        'United Arab Emirates',
        'France',
        'Netherlands',
        'Switzerland',
        'Sweden',
        'Japan',
        'Turkey',
        'Other Worldwide Destination',
      ],
      confirmation: {
        kicker: 'Order Registered',
        title: 'Thank you for supporting Afghan artisans',
        message:
          'Your order is now recorded in the Soozan central system. The store manager will contact you via WhatsApp and Email to finalize payment and share your insured DHL tracking code.',
        orderNumberLabel: 'Order Reference',
        destinationLabel: 'Destination',
        carrierLabel: 'Dispatch Method',
        paymentMethodLabel: 'Payment Method',
        managerContactLabel: 'Manager WhatsApp',
        nextStepsTitle: 'How to complete your payment',
        whatsappFollowup: 'Send Order to Manager on WhatsApp',
        continueShopping: 'Return to Storefront',
      },
    },
    producerPortal: {
      kicker: 'Section 1 · Producers & Artisans',
      title: 'Artisan Submission Studio',
      subtitle:
        'Afghan weavers, embroiderers, silversmiths, and potters can submit handcrafted pieces directly using WhatsApp, Telegram, Instagram, Facebook, or phone—no Google account required.',
      optionalGoogleNote: 'Optional: Have a Gmail account? Sign in to sync across devices.',
      signInButton: 'Sign In with Google (Optional)',
      contactPlatformLabel: 'Your Preferred Social / Messaging Account',
      contactPlatforms: {
        whatsapp: 'WhatsApp',
        telegram: 'Telegram',
        instagram: 'Instagram',
        facebook: 'Facebook',
        phone: 'Direct Phone / SMS',
        google: 'Google Account',
      },
      contactHandlePlaceholder: {
        whatsapp: '+93 70 123 4567',
        telegram: '@herat_artisan or +937...',
        instagram: '@soozan_weaver',
        facebook: 'facebook.com/artisan.name',
        phone: '0701234567',
        google: 'artisan@gmail.com',
      },
      formTitle: 'Add New Handcrafted Sample',
      editTitle: 'Edit Submitted Sample',
      artisanNameLabel: 'Artisan / Workshop Name',
      artisanWhatsappLabel: 'Account ID / Phone Number (Private to Manager)',
      categoryLabel: 'Craft Category',
      nameFaLabel: 'Piece Name (Persian / Dari)',
      nameEnLabel: 'Piece Name (English)',
      originFaLabel: 'Origin Region (Persian)',
      originEnLabel: 'Origin Region (English)',
      materialFaLabel: 'Materials & Technique (Persian)',
      materialEnLabel: 'Materials & Technique (English)',
      dimensionsLabel: 'Dimensions & Weight',
      priceUsdLabel: 'Retail Price ($ USD)',
      wholesaleCostLabel: 'Producer Net Payout ($ USD)',
      stockCountLabel: 'Quantity Available',
      availabilityLabel: 'Availability Status',
      craftNoteFaLabel: 'Short Craft Summary (Persian)',
      craftNoteEnLabel: 'Short Craft Summary (English)',
      fullStoryFaLabel: 'Full Craft Details & Heritage Story (Persian)',
      fullStoryEnLabel: 'Full Craft Details & Heritage Story (English)',
      imageLabel: 'Product Photograph',
      uploadPhotoButton: 'Upload Photo from Device',
      imageUrlPlaceholder: 'Or paste image URL...',
      galleryLabel: 'Additional Gallery Photos (Optional)',
      addGalleryPhotoButton: 'Add More Photos',
      removePhotoLabel: 'Remove photo',
      galleryHint: 'Up to 4 extra photos (close-ups, back side, or packaging). Automatically compressed.',
      galleryLimitNotice: 'Maximum 4 extra photos reached.',
      gallerySizeError: 'One photo was too large even after compression. Please choose a smaller photo.',
      submitButton: 'Submit Sample for Manager Review',
      updateButton: 'Save Changes',
      cancelEditButton: 'Cancel Edit',
      submitting: 'Saving Listing...',
      submittedSuccess:
        'Your handcrafted sample has been submitted with all details and sent to the Soozan Manager for review.',
      myListingsTitle: 'Your Submitted Craft Samples',
      noListingsYet: 'You have not submitted any handcrafted samples yet.',
      editAction: 'Edit',
      deleteAction: 'Delete',
      statusLabels: {
        pending: 'Pending Manager Review',
        approved: 'Published in Store',
        rejected: 'Needs Revision',
      },
    },
    adminPortal: {
      kicker: 'Manager Control Center',
      title: 'Soozan Central Administration',
      subtitle:
        'Full control over catalog approvals, adding/removing samples, verifying international payments, coordinating producer payouts, and dispatching shipments.',
      metrics: {
        published: 'Published Samples',
        pending: 'Pending Review',
        ordersCount: 'Total Orders',
        collectedRevenue: 'Verified Payments',
        awaitingPayment: 'Awaiting Payment',
      },
      tabs: {
        orders: 'Orders, Payments & Shipping',
        catalog: 'Catalog & Producer Samples',
        customRequests: 'Custom Requests & Offers',
        trust: 'Reviews & Payout Trust',
        analytics: 'Visitors & Usage Stats',
        settings: 'Manager Contact & Payment Rules',
      },
      analytics: {
        title: 'Visitors & Storefront Activity',
        subtitle:
          'Private manager-only overview of storefront visits, unique devices, language preferences, and active marketplace participants.',
        refreshButton: 'Refresh Stats',
        loading: 'Loading visitor analytics...',
        totalVisitsLabel: 'Total Visits (All Time)',
        uniqueVisitorsLabel: 'Unique Visitors / Devices',
        todayVisitsLabel: "Today's Visits (UTC)",
        todayUniqueLabel: "Today's Unique Visitors",
        pwaInstallsLabel: 'Installed App Sessions',
        activeBuyersLabel: 'Active Buyers (Ordered)',
        activeArtisansLabel: 'Registered Artisans',
        customRequestsCountLabel: 'Custom Craft Requests',
        reviewsAndTrustLabel: 'Reviews & Payout Confirmations',
        languageBreakdownTitle: 'Visitor Language Usage',
        deviceBreakdownTitle: 'Device & App Access',
        mobileLabel: 'Mobile',
        desktopLabel: 'Desktop',
        installedAppLabel: 'Installed App (PWA)',
        browserLabel: 'Web Browser',
        recentVisitsTitle: 'Recent Storefront Sessions',
        recentVisitsEmpty: 'No visitor sessions recorded yet.',
        newVisitorBadge: 'New Visitor',
        returningVisitorBadge: 'Returning',
        sampleNote: 'Language and device shares are calculated from up to the latest 250 visits.',
      },
      seedShowcaseButton: 'Load Default Showcase into Database',
      addNewProductButton: 'Add New Sample Directly',
      ordersEmpty: 'No international customer orders have been placed yet.',
      orderCustomerLabel: 'Customer',
      orderAddressLabel: 'Delivery Address',
      orderItemsLabel: 'Ordered Pieces',
      paymentMethodLabel: 'Payment Method',
      paymentStatusLabel: 'Payment Status',
      shippingStatusLabel: 'Shipping Status',
      shippingCostLabel: 'Shipping Cost (USD)',
      shippingCostHint: 'Per carrier agreement',
      trackingCodeLabel: 'DHL / Air Tracking Code',
      adminNotesLabel: 'Manager Notes',
      saveOrderButton: 'Save Order Update',
      deleteOrderButton: 'Delete Order',
      contactBuyerWhatsapp: 'WhatsApp Buyer',
      paymentStatuses: {
        awaiting_payment: 'Awaiting Payment',
        paid_verified: 'Payment Received & Verified',
        payout_settled: 'Producer Payout Settled',
      },
      shippingStatuses: {
        pending_review: 'Pending Review',
        packed_kabul: 'Packed at Atelier',
        shipped_dhl: 'Dispatched (DHL / Air)',
        delivered: 'Delivered',
      },
      approveButton: 'Approve & Publish',
      rejectButton: 'Hide / Reject',
      deleteProductButton: 'Delete Sample',
      editProductButton: 'Edit',
      privateProducerInfo: 'Private Producer Details',
      wholesaleLabel: 'Producer Net Payout',
      contactProducerWhatsapp: 'WhatsApp Producer',
      settingsTitle: 'Store Payment & WhatsApp Settings',
      managerWhatsappLabel: 'Manager WhatsApp Number',
      managerEmailLabel: 'Manager Email',
      hesabPayNumberLabel: 'HesabPay Account Number',
      paymentInstructionsEnLabel: 'Checkout Payment Instructions (English)',
      paymentInstructionsFaLabel: 'Checkout Payment Instructions (Persian)',
      saveSettingsButton: 'Save Settings',
      savedNotice: 'Saved successfully.',
      customRequestsEmpty: 'No customer custom craft requests have been submitted yet.',
      loadBuyerAndOffersButton: 'View Buyer Contact & Producer Offers',
      buyerPrivateContactLabel: 'Private Buyer Contact',
      producerOffersLabel: 'Artisan Applications / Offers',
      noOffersYet: 'No artisans have submitted an offer for this request yet.',
      selectOfferButton: 'Select Artisan & Assign Order',
      deleteRequestButton: 'Delete Request',
      assignedArtisanLabel: 'Assigned Artisan',
      requestStatusLabel: 'Request Status',
      saveRequestStatusButton: 'Save Status',
      reviewsSectionTitle: 'Customer Reviews & Ratings',
      payoutSectionTitle: 'Direct Artisan Payout Confirmations',
      noReviewsAdmin: 'No customer reviews submitted yet.',
      noPayoutsAdmin: 'No artisan payout confirmations submitted yet.',
      loadArtisanContactButton: 'Show Private Verification Contact',
      approveTrustButton: 'Approve & Publish',
      rejectTrustButton: 'Hide / Reject',
      deleteTrustButton: 'Delete Permanently',
    },
    customRequests: {
      buyerKicker: 'Bespoke Commissions',
      buyerTitle: 'Request a Custom Handcrafted Piece',
      buyerSubtitle:
        'Specify exact dimensions, size, color, target price, and build date. Once an Afghan producer accepts to craft your order, the request automatically closes to others and proceeds under Soozan Manager coordination.',
      ctaScrollButton: 'Request Custom Craft',
      formTitle: 'Submit Custom Craft Order',
      categoryLabel: 'Craft Category',
      titleLabel: 'Piece Title / Product Name',
      titlePlaceholder: 'e.g., Custom Khal Mohammadi Wool Carpet',
      dimensionsLabel: 'Product Dimensions',
      dimensionsPlaceholder: 'e.g., 250 × 180 cm',
      sizeLabel: 'Size / Fit',
      sizePlaceholder: 'e.g., Large / Ring 7 / M',
      colorLabel: 'Colors & Dye Palette',
      colorPlaceholder: 'e.g., Lapis Blue, Madder Crimson, Ivory',
      targetDateLabel: 'Target Build / Delivery Date',
      specsLabel: 'Additional Craft Details & Pattern Notes',
      specsPlaceholder:
        'Describe weave density, motifs, engravings, or any special instructions...',
      budgetLabel: 'Offered Price ($ USD)',
      countryLabel: 'Destination Country',
      referencePhotoLabel: 'Optional Reference Sketch or Photo',
      uploadPhotoButton: 'Upload Reference Photo',
      buyerNameLabel: 'Your Name (Private to Manager)',
      buyerNamePlaceholder: 'Layla Mansoor',
      buyerWhatsappLabel: 'Your WhatsApp / Telegram (Private to Manager)',
      buyerWhatsappPlaceholder: '+44 7700 900123',
      buyerEmailLabel: 'Email (Optional)',
      buyerEmailPlaceholder: 'layla@example.com',
      submitButton: 'Post Custom Craft Order',
      submitting: 'Posting Request...',
      validationError:
        'Please complete title, dimensions, size, color, price, build date, specs, and your WhatsApp/name.',
      successMessage:
        'Your custom order is live for Afghan artisans. As soon as a producer accepts it, the order closes to others and the Soozan Manager coordinates production.',
      boardTitle: 'Customer Custom Orders',
      boardEmpty: 'No custom craft orders have been posted yet.',
      dimensionsPrefix: 'Dimensions:',
      sizePrefix: 'Size:',
      colorPrefix: 'Color:',
      budgetPrefix: 'Target Price:',
      destinationPrefix: 'Destination:',
      targetDatePrefix: 'Build Date:',
      assignedToPrefix: 'Claimed & Closed by:',
      producerBoardKicker: 'Customer Custom Commissions',
      producerBoardTitle: 'Custom Orders Seeking an Artisan',
      producerBoardSubtitle:
        'Review custom orders with dimensions, size, color, price, and target build date. Whichever producer claims an order first closes it exclusively for their workshop (no Google account needed).',
      producerBoardEmpty: 'No custom orders have been submitted yet.',
      offerButton: 'Accept & Claim Order (Closes Order)',
      cancelOfferButton: 'Close Form',
      offerFormTitle: 'Confirm Craft Acceptance',
      quotedPriceLabel: 'Confirmed Crafting Price ($ USD)',
      estimatedDaysLabel: 'Estimated Build Days',
      offerNoteLabel: 'Materials & Production Commitment Note',
      offerNotePlaceholder: 'Confirm materials, timeline, and delivery readiness...',
      submitOfferButton: 'Accept Order & Close for Others',
      submittingOffer: 'Claiming Order...',
      offerSuccessMessage:
        'You have claimed this custom order and it is now closed to other producers. The Soozan Manager will contact you via your messaging handle.',
      offerValidationError:
        'Please complete your workshop name, contact handle, confirmed USD price, days, and crafting note.',
      offerSentBadge: 'Claimed by You',
      requestStatuses: {
        open: 'Open for Producers',
        assigned: 'Closed · Claimed by Artisan',
        completed: 'Completed',
        closed: 'Closed',
      },
      offerStatuses: {
        submitted: 'Submitted',
        selected: 'Accepted & Assigned',
        declined: 'Not Selected',
      },
    },
    buyerOrders: {
      title: 'My International Orders',
      empty: 'You have not placed any orders with this account yet.',
      close: 'Close',
      trackingLabel: 'Tracking Code',
    },
    about: {
      kicker: 'About Soozan',
      title: 'Supporting Authentic Afghan Craftsmanship',
      lead: 'Soozan is a pathway to showcase authentic Afghan craftsmanship to the world and a bridge connecting Afghan artisans and creators to collectors everywhere.',
      body: '',
      pillars: [
        {
          title: '1. 100% Handmade & Natural',
          detail: '',
        },
        {
          title: '2. Crafted with Traditional Materials & Tools',
          detail: '',
        },
        {
          title: '3. Shipped to Most Countries Worldwide',
          detail: '',
        },
      ],
    },
    footer: {
      tagline:
        'Authentic Afghan hand-knotted carpets, silk embroidery, lapis jewelry, and ceramics—crafted by hand and delivered worldwide.',
      quickLinksTitle: 'Quick Links',
      contactTitle: 'Manager & Atelier Contact',
      dispatchLocation: 'Dispatch Studio: Kabul, Afghanistan',
      emailAddress: 'mohammadinasrullah65@gmail.com',
      whatsappButton: 'WhatsApp Manager (+93764961324)',
      shippingTitle: 'Worldwide Dispatch & Authenticity',
      shippingEmblems: [
        'DHL Express Worldwide',
        'Registered Air Freight',
        'Handmade Origin Certified',
      ],
      copyright: '© 2026 Soozan Artisan Collective. All rights reserved.',
    },
    pwa: {
      installButton: 'Install App',
      installIosButton: 'Install App',
      iosModalTitle: 'Install Soozan on iPhone / iPad',
      iosStep1: '1. Tap the Share button in Safari at the bottom of your screen.',
      iosStep2: '2. Scroll down and tap "Add to Home Screen" to install Soozan.',
      iosClose: 'Close',
      offlineBanner: 'Offline mode — showing cached content.',
    },
    trust: {
      reviewsKicker: 'Buyer Voices',
      reviewsTitle: 'Customer Reviews & Ratings',
      reviewsSubtitle:
        'Verified feedback from international collectors and families who ordered authentic Afghan handicrafts through Soozan.',
      averageRatingLabel: 'Average Rating',
      reviewsCountLabel: 'Approved Reviews',
      noReviewsYet: 'Be the first international buyer to share your review with our community.',
      writeReviewTitle: 'Share Your Experience',
      reviewerNameLabel: 'Your Name',
      reviewerNamePlaceholder: 'Layla Mansoor',
      reviewerCountryLabel: 'City / Country',
      reviewerCountryPlaceholder: 'London, UK',
      purchasedCraftLabel: 'Craft Purchased (optional)',
      purchasedCraftPlaceholder: 'Khal Mohammadi Rug / Silk Shawl',
      ratingLabel: 'Star Rating',
      commentLabel: 'Your Review',
      commentPlaceholder: 'Share your thoughts on craftsmanship, packaging, and delivery...',
      submitReviewButton: 'Submit Review',
      submittingReview: 'Submitting Review...',
      reviewSuccessMessage:
        'Thank you! Your review has been saved and will appear publicly once approved by the Soozan manager.',
      reviewValidationError: 'Please enter your name, city/country, and a review of at least 5 characters.',
      payoutKicker: 'Artisan Transparency & Social Impact',
      payoutTitle: 'Direct Payout Confirmations from Artisans',
      payoutSubtitle:
        'Tailors, weavers, embroiderers, and craftspeople across Afghanistan confirm directly to buyers that they received their earnings—so your purchase directly supports Afghan women and men.',
      payoutMissionBanner:
        'Soozan exists to empower Afghan men and women artisans. Read direct payout confirmations written by the craftspeople themselves.',
      noPayoutsYet: 'Artisan payout confirmations submitted by tailors and workshops will appear here once verified.',
      verifiedBadge: 'Payout Confirmed by Artisan',
      postPayoutCta: 'Are you an artisan? Confirm your payout',
      producerPayoutKicker: 'Direct Reassurance to Buyers',
      producerPayoutTitle: 'Confirm You Received Payment (For Buyers’ Peace of Mind)',
      producerPayoutSubtitle:
        'If you are a tailor, weaver, embroiderer, or seller who received payment for your craft through Soozan, write a short confirmation note so buyers worldwide feel confident supporting Afghan artisans.',
      artisanNameLabel: 'Your Name or Workshop',
      artisanLocationLabel: 'City / Province',
      artisanLocationPlaceholder: 'Herat / Kabul / Mazar-i-Sharif',
      craftItemLabel: 'Craft or Order Completed',
      craftItemPlaceholder: 'Kandahari Silk Embroidery / Handwoven Rug',
      amountNoteLabel: 'Payment Received Note (optional)',
      amountNotePlaceholder: 'e.g., Full $180 payment received',
      artisanContactLabel: 'Your Private Contact (for Manager Verification)',
      confirmationMessageLabel: 'Your Direct Message to Buyers',
      confirmationMessagePlaceholder:
        'Write honestly to buyers confirming that you received your payment directly and safely for your work...',
      submitPayoutButton: 'Publish Payout Confirmation for Buyers',
      submittingPayout: 'Sending Confirmation...',
      payoutSuccessMessage:
        'Your payout confirmation has been recorded! Once reviewed by the Soozan manager, buyers worldwide will see your reassurance.',
      payoutValidationError:
        'Please enter your name, city/province, craft completed, verification contact (at least 3 chars), and a message of at least 5 characters.',
      myPayoutConfirmationsTitle: 'Your Submitted Payout Confirmations',
      statusLabels: {
        pending: 'Pending Manager Review',
        approved: 'Published for Buyers',
        rejected: 'Hidden / Needs Update',
      },
    },
    communityAid: {
      kicker: 'Community Aid · Help Families in Need',
      title: 'Support Vulnerable Families & Artisans in Afghanistan',
      subtitle:
        'Even without buying a product, anyone who wishes to help can contribute directly toward food parcels, winter essentials, and craft tools for struggling households and widowed women artisans.',
      pillarsTitle: 'How your kindness helps',
      pillars: [
        {
          title: 'Food & Daily Essentials',
          detail: 'Emergency flour, oil, rice, and basic groceries delivered directly to families in hardship.',
        },
        {
          title: 'Supporting Widows & Women Artisans',
          detail: 'Supplying yarn, silk threads, needles, and raw materials so vulnerable women can earn dignified income.',
        },
        {
          title: 'Direct Distribution & Care',
          detail: 'Coordinated personally by the Soozan manager with confirmation shared with donors on request.',
        },
      ],
      amountTitle: 'Choose an optional contribution amount',
      customAmountLabel: 'Or enter custom amount (USD)',
      customAmountPlaceholder: 'e.g., 35',
      anyAmountHint: 'Any amount—large or small—makes a real difference.',
      methodsTitle: '3 Ways to Send Your Contribution',
      methodsSubtitle: 'Follow the step-by-step guide below for the method that works best for you.',
      hesabPayTitle: 'HesabPay (Direct & Instant)',
      hesabPaySubtitle: 'Fastest option inside Afghanistan or with a HesabPay wallet',
      hesabPaySteps: [
        'Copy the official HesabPay number shown above.',
        'Open HesabPay and choose Send Money / Transfer.',
        'Enter the number and the amount you wish to donate, writing "Aid" in the note if available.',
        'Send your transfer screenshot on WhatsApp (+93764961324) so it is dedicated specifically to family aid.',
      ],
      whatsappTitle: 'Direct Coordination on WhatsApp',
      whatsappSubtitle: 'Recommended for international donors or questions before sending',
      whatsappSteps: [
        'Tap the WhatsApp button below with your chosen amount ready.',
        'Tell the manager if you want your gift directed toward food, winter help, or women’s craft tools.',
        'Receive the safest transfer method for your country and request delivery confirmation afterward.',
      ],
      whatsappButton: 'Coordinate Aid on WhatsApp',
      transferTitle: 'International Remittance / Bank Wire',
      transferSubtitle: 'For contributors abroad sending via Sarafi, Hawala, or bank transfer',
      transferSteps: [
        'Message the Soozan manager on WhatsApp (+93764961324) to get verified bank or Sarafi details.',
        'Complete the transfer and keep the receipt or remittance code.',
        'Share the receipt privately with the manager so your gift is tracked and confirmed upon distribution.',
      ],
      transparencyTitle: 'Transparency & Honesty Promise',
      transparencyBody:
        'Contributions are voluntary and separate from storefront purchases. Donors may message the manager on WhatsApp at any time to ask where their contribution is allocated and receive confirmation updates.',
      accountLabel: 'HesabPay Number',
      copyButton: 'Copy',
      copiedNotice: 'Copied',
      whatsappMessagePrefix: 'Hello Soozan Manager, I would like to contribute',
      whatsappMessageGeneral: 'Hello Soozan Manager, I would like to contribute to help families in need.',
      optionalAmountLabel: 'toward helping families in need through Soozan.',
    },
    security: {
      antiScamTitle: 'Official Payment Verification & Anti-Scam Notice',
      antiScamBody:
        'Only pay or coordinate orders using the two official Soozan numbers shown below. Soozan never contacts buyers from unknown accounts or asks for payments to personal third-party numbers.',
      officialWhatsappLabel: 'Official Manager WhatsApp',
      officialHesabPayLabel: 'Official HesabPay Number',
      neverShareCodeNote:
        'Never post payment receipts or remittance codes in public comments—send them privately to the official WhatsApp number only.',
    },
  },
  fa: {
    brandName: 'سوزن',
    nav: {
      collection: 'بخش مشتریان',
      producers: 'بخش تولیدکننده‌ها',
      story: 'داستان ما',
      contact: 'تماس با ما',
      aid: 'کمک به نیازمندان',
    },
    menu: {
      buttonLabel: 'گزینه‌ها',
      languageLabel: 'زبان سایت',
      portalsTitle: 'بخش‌های اصلی سایت',
      exploreTitle: 'بخش‌های فروشگاه',
      accountTitle: 'حساب کاربری و برنامه',
      customOrders: 'سفارش ساخت اختصاصی',
      reviewsAndTrust: 'نظرات و اطمینان پرداخت',
      reviewsLabel: 'نظرات خریداران',
      payoutsLabel: 'اطمینان از دریافت پول',
      backToStore: 'بازگشت به فروشگاه مشتریان',
    },
    bottomNav: {
      buyers: 'بخش مشتریان',
      producers: 'بخش تولیدکننده',
      customOrder: 'سفارش اختصاصی',
    },
    sections: {
      buyersTab: 'بخش مشتریان و خریدکننده‌ها',
      producersTab: 'بخش تولیدکننده‌ها و هنرمندان',
      adminTab: 'پنل مدیریت کل سایت',
      signIn: 'ورود',
      signOut: 'خروج',
      signedInAs: 'کاربر:',
      myOrdersButton: 'سفارش‌های من',
    },
    langToggleLabel: 'فارسی',
    bagButton: 'سبد خرید',
    hero: {
      kicker: 'کابل · هرات · بدخشان',
      headline: 'هنر اصیل دست‌ساز افغانستان به خانه شما در سراسر جهان',
      subheadline:
        'قالین‌های دست‌باف گره‌خورده، سوزن‌دوزی ظریف خامک قندهاری، جواهرات نقره و لاجورد بدخشان و سفال استالف؛ مستقیماً از دستان هنرمندان افغانستان با مدیریت و ارسال مطمئن سوزن.',
      ctaPrimary: 'مشاهده محصولات',
      ctaProducer: 'ثبت نمونه کار (تولیدکننده‌ها)',
      imageAlt:
        'مجموعه صنایع دستی اصیل افغانستان شامل قالین دست‌باف لاجوردی، گردنبند نقره و لاجورد بدخشان، سوزن‌دوزی ابریشمی و کوزه سفالی استالف',
      provenance: [
        { value: '۱۰۰٪', label: 'اصالت تضمین‌شده دست‌ساز' },
        { value: '+۱۴۰', label: 'بانوی هنرمند همکار' },
        { value: '+۴۵', label: 'کشور مقصد ارسال' },
        { value: '۴ تا ۷ روز', label: 'ارسال بیمه‌شده DHL' },
      ],
    },
    catalog: {
      heading: 'نمونه‌های پرطرفدار',
      subheading:
        'تمامی آثار پس از بررسی و تایید مدیر مجموعه سوزن با بسته‌بندی امن بین‌المللی به سراسر دنیا ارسال می‌شوند.',
      categories: {
        all: 'همه آثار',
        carpets: 'قالین و گلیم دست‌باف',
        embroidery: 'سوزن‌دوزی و لباس‌های سنتی',
        jewelry: 'جواهرات نقره و سنگ لاجورد',
        pottery: 'ظروف سفالی و چوبی',
      },
      shortCategories: {
        all: 'همه',
        carpets: 'قالین دستباف',
        embroidery: 'گلدوزی و خامک',
        jewelry: 'زیورآلات لاجورد',
        pottery: 'سفال و ظروف',
      },
      addToBag: 'افزودن به سبد خرید',
      addShort: 'افزودن',
      addedNotice: 'اضافه شد',
      viewDetails: 'جزئیات اثر',
      usdSuffix: 'دلار',
      emptyCategory: 'در حال حاضر اثری در این دسته‌بندی ثبت نشده است.',
      artisanLabel: 'اثر هنرمند:',
      searchPlaceholder: 'جستجوی هنر و صنایع دستی...',
      filterButton: 'فیلتر و مرتب‌سازی',
      clearFilters: 'پاک کردن فیلترها',
      sortLabel: 'مرتب‌سازی',
      sortNewest: 'جدیدترین',
      sortPriceAsc: 'ارزان‌ترین',
      sortPriceDesc: 'گران‌ترین',
      favoritesOnly: 'فقط علاقه‌مندی‌ها',
      favoriteAdd: 'افزودن به علاقه‌مندی‌ها',
      favoriteRemove: 'حذف از علاقه‌مندی‌ها',
      noResults: 'هیچ اثری با جستجو یا فیلتر انتخاب‌شده پیدا نشد.',
      resultsCount: 'اثر',
      marketplaceDivider: 'سوزن · بازارچه صنایع دستی افغانستان',
    },
    modal: {
      artisanLabel: 'هنرمند / کارگاه',
      originLabel: 'خاستگاه اثر',
      materialLabel: 'مواد و تکنیک ساخت',
      dimensionsLabel: 'ابعاد',
      stockLabel: 'تعداد موجود',
      availabilityLabel: 'وضعیت موجودی',
      close: 'بستن',
      prevPhoto: 'عکس قبلی',
      nextPhoto: 'عکس بعدی',
      photoThumbnailLabel: 'عکس',
      copyLinkButton: 'کپی لینک مستقیم',
      linkCopiedNotice: 'لینک کپی شد',
      shareButton: 'اشتراک‌گذاری',
      shareWhatsappButton: 'واتساپ',
    },
    cart: {
      title: 'سبد خرید شما',
      emptyTitle: 'سبد خرید شما خالی است',
      emptyText:
        'از قالین‌های دست‌باف، سوزن‌دوزی‌های ابریشمی و جواهرات لاجورد بدخشان دیدن کنید.',
      browseAction: 'مشاهده محصولات',
      subtotal: 'جمع کل',
      shippingNote: 'هزینه ارسال بین‌المللی در مرحله تسویه‌حساب انتخاب و محاسبه می‌شود.',
      remove: 'حذف',
      proceedCheckout: 'تکمیل خرید و ثبت سفارش',
      closeCart: 'بستن سبد خرید',
    },
    checkout: {
      title: 'ثبت سفارش بین‌المللی',
      subtitle: 'تمامی امور پرداخت و ارسال بین‌المللی مستقیماً زیر نظر مدیر فروشگاه سوزن انجام می‌شود.',
      backToBag: 'بازگشت به سبد خرید',
      authNoticeTitle: 'تایید حساب خریدار',
      authNoticeText:
        'برای ثبت امن سفارش و پیگیری وضعیت پرداخت و کد رهگیری DHL، با حساب گوگل خود وارد شوید.',
      authButton: 'ورود با گوگل و ادامه خرید',
      fullNameLabel: 'نام کامل',
      fullNamePlaceholder: 'مریم اکبری',
      emailLabel: 'ایمیل',
      emailPlaceholder: 'maryam@example.com',
      whatsappLabel: 'شماره واتساپ',
      whatsappPlaceholder: '+49 170 1234567',
      countryLabel: 'کشور مقصد',
      addressLabel: 'آدرس دقیق پستی و کد پستی',
      addressPlaceholder: 'نام خیابان، پلاک، شهر، ایالت و کد پستی',
      shippingMethodLabel: 'روش ارسال بین‌المللی',
      paymentMethodLabel: 'روش پرداخت و راهنمای کامل',
      paymentGuideHeading: 'راهنمای گام‌به‌گام روش انتخاب‌شده',
      bestForLabel: 'مناسب برای',
      stepsLabel: 'مراحل پرداخت',
      noteLabel: 'نکته مهم امنیتی',
      copyNumberButton: 'کپی شماره',
      copiedNotice: 'کپی شد',
      hesabPayAccountLabel: 'شماره حساب پی (HesabPay)',
      allGuidesToggleShow: 'مشاهده راهنمای کامل هر ۳ روش پرداخت',
      allGuidesToggleHide: 'بستن راهنمای کامل روش‌های پرداخت',
      allGuidesTitle: 'توضیح و راهنمای کامل تمام روش‌های پرداخت',
      paymentOptions: {
        hesabpay: {
          name: 'پرداخت با حساب پی (۰۷۶۴۹۶۱۳۲۴)',
          shortName: 'حساب پی (HesabPay)',
          detail: 'انتقال سریع و مستقیم به شماره رسمی حساب پی فروشگاه سوزن',
          bestFor: 'خریداران داخل افغانستان و همه کسانی که کیف پول فعال حساب پی دارند.',
          steps: [
            'ابتدا همین‌جا سفارش خود را ثبت کنید تا کد پیگیری سفارش (مثل SZN-12345) صادر شود.',
            'برنامه حساب پی (HesabPay) را روی گوشی باز کنید و گزینه ارسال پول / انتقال وجه را بزنید.',
            'شماره رسمی حساب پی سوزن (0764961324) را وارد کنید و در صورت نیاز نام گیرنده را با مدیر چک کنید.',
            'مبلغ دقیق سفارش را انتقال دهید، از رسید یا کد تراکنش عکس بگیرید و همراه کد سفارش به واتساپ (+93764961324) بفرستید تا سفارش سریعاً تایید و آماده ارسال شود.',
          ],
          tip: 'قبل از تایید انتقال، ارقام شماره (0764961324) را دوباره بررسی کنید و رسید پرداخت را تا دریافت کد رهگیری بسته نزد خود نگه دارید.',
        },
        whatsapp_deposit: {
          name: 'هماهنگی پرداخت مستقیم با مدیر در واتساپ (+93764961324)',
          shortName: 'واتساپ مدیر',
          detail: 'دریافت صورت‌حساب تاییدشده و راهنمایی انتخاب راحت‌ترین راه واریز از مدیر سایت',
          bestFor: 'مشتریان خارج از کشور یا کسانی که می‌خواهند قبل از واریز، تبدیل ارز و بهترین روش انتقال را مستقیم با مدیر هماهنگ کنند.',
          steps: [
            'اطلاعات ارسال را تکمیل کنید و سفارش را ثبت نمایید تا کد پیگیری دریافت کنید.',
            'روی دکمه «ارسال کد سفارش به مدیر در واتساپ» در صفحه تایید بزنید.',
            'مدیر فروشگاه صورت‌حساب نهایی و مطمئن‌ترین راه پرداخت مناسب کشور شما را برایتان ارسال می‌کند.',
            'پس از واریز، عکس رسید را در همان گفتگوی واتساپ بفرستید تا بسته‌بندی و ارسال بیمه‌شده آغاز شود.',
          ],
          tip: 'فقط به پیام‌ها و شماره حساب‌هایی اعتماد کنید که مستقیماً از شماره رسمی مدیر سوزن (+93764961324) ارسال می‌شوند.',
        },
        direct_transfer: {
          name: 'حواله بانکی یا صرافی بین‌المللی',
          shortName: 'حواله بانکی / صرافی',
          detail: 'ارسال مشخصات حساب بانکی یا صرافی معتبر پس از ثبت سفارش توسط مدیر',
          bestFor: 'سفارش‌های بزرگ‌تر (قالی، خرید عمده) و خریداران مقیم اروپا، آمریکا، کانادا، استرالیا و کشورهای خلیج.',
          steps: [
            'سفارش را همراه با آدرس دقیق و شماره واتساپ ثبت کنید تا کالا برای شما رزرو شود.',
            'مدیر مشخصات دقیق حساب بانکی بین‌المللی (IBAN / SWIFT) یا صرافی معتبر متناسب با کشور شما را ارسال می‌کند.',
            'حواله را انجام دهید و کد سفارش را در یادداشت انتقال بنویسید یا کد حواله صرافی را دریافت کنید.',
            'رسید بانکی یا کد حواله را به واتساپ مدیر (+93764961324) بفرستید؛ بلافاصله پس از تایید دریافت مبلغ، سفارش بسته‌بندی و ارسال می‌شود.',
          ],
          tip: 'کد حواله صرافی را هرگز در جای عمومی منتشر نکنید و فقط در گفتگوی خصوصی به شماره رسمی مدیر بفرستید.',
        },
      },
      shippingOptions: {
        dhl_express: {
          name: 'پست سریع بین‌المللی DHL Express',
          eta: '۴ تا ۷ روز کاری · هزینه بر اساس نرخ توافقی با شرکت حمل‌ونقل',
        },
        air_freight: {
          name: 'پست هوایی سفارشی / آرامکس (Aramex)',
          eta: '۱۰ تا ۱۴ روز کاری · هزینه بر اساس نرخ توافقی با شرکت حمل‌ونقل',
        },
      },
      shippingQuotedLabel: 'تعیین توسط مدیر',
      shippingQuotedNote:
        'هزینه نهایی ارسال بر اساس کشور مقصد، وزن بسته و نرخ توافق‌شده با شرکت حمل‌ونقل توسط مدیر فروشگاه تعیین و اعلام می‌شود.',
      orderSummary: 'خلاصه سفارش',
      subtotalLabel: 'جمع محصولات',
      shippingLabel: 'هزینه ارسال بین‌المللی',
      totalLabel: 'جمع فعلی (بدون هزینه ارسال)',
      submitOrder: 'تایید و ثبت نهایی سفارش',
      submitting: 'در حال ثبت سفارش...',
      validationError: 'لطفاً تمام فیلدهای الزامی ارسال بین‌المللی را تکمیل نمایید.',
      countries: [
        'United States (ایالات متحده)',
        'United Kingdom (بریتانیا)',
        'Germany (آلمان)',
        'Canada (کانادا)',
        'Australia (استرالیا)',
        'United Arab Emirates (امارات متحده عربی)',
        'France (فرانسه)',
        'Netherlands (هلند)',
        'Switzerland (سوئیس)',
        'Sweden (سوئد)',
        'Japan (ژاپن)',
        'Turkey (ترکیه)',
        'سایر کشورهای جهان',
      ],
      confirmation: {
        kicker: 'سفارش شما ثبت شد',
        title: 'سپاس از حمایت شما از هنرمندان افغانستان',
        message:
          'سفارش شما در سیستم مرکزی سوزن ثبت شد. مدیر فروشگاه از طریق واتساپ (+93764961324) و ایمیل برای تایید پرداخت و ارسال کد رهگیری با شما در تماس خواهد بود.',
        orderNumberLabel: 'کد پیگیری سفارش',
        destinationLabel: 'کشور مقصد',
        carrierLabel: 'روش ارسال',
        paymentMethodLabel: 'روش پرداخت',
        managerContactLabel: 'واتساپ مدیر فروشگاه',
        nextStepsTitle: 'راهنمای تکمیل پرداخت شما',
        whatsappFollowup: 'ارسال کد سفارش به مدیر در واتساپ',
        continueShopping: 'بازگشت به فروشگاه',
      },
    },
    producerPortal: {
      kicker: 'بخش اول · تولیدکننده‌ها و هنرمندان',
      title: 'کارگاه ثبت نمونه کار تولیدکننده‌ها',
      subtitle:
        'تولیدکننده‌ها، قالی‌بافان، سوزن‌دوزان، زرگران و سفالگران عزیز در سراسر افغانستان بدون نیاز به حساب گوگل و تنها با اکانت واتساپ، تلگرام، اینستاگرام، فیس‌بوک یا شماره تماس خود می‌توانند نمونه کارشان را با تمام جزئیات ثبت کنند.',
      optionalGoogleNote: 'اختیاری: اگر حساب گوگل دارید می‌توانید وارد شوید تا نمونه‌ها روی همه دستگاه‌ها ذخیره شود.',
      signInButton: 'ورود اختیاری با گوگل',
      contactPlatformLabel: 'شبکه اجتماعی یا پیام‌رسان شما برای ارتباط با مدیر',
      contactPlatforms: {
        whatsapp: 'واتساپ (WhatsApp)',
        telegram: 'تلگرام (Telegram)',
        instagram: 'اینستاگرام (Instagram)',
        facebook: 'فیس‌بوک (Facebook)',
        phone: 'شماره تماس مستقیم',
        google: 'حساب گوگل',
      },
      contactHandlePlaceholder: {
        whatsapp: '0701234567 یا +93701234567',
        telegram: '@username یا شماره تلگرام',
        instagram: '@page_name',
        facebook: 'نام پروفایل یا لینک فیس‌بوک',
        phone: '0701234567',
        google: 'example@gmail.com',
      },
      formTitle: 'ثبت نمونه کار جدید با تمام جزئیات',
      editTitle: 'ویرایش نمونه کار',
      artisanNameLabel: 'نام هنرمند یا کارگاه تولیدی',
      artisanWhatsappLabel: 'آیدی تلگرام / شبکه اجتماعی یا شماره تماس (محرمانه نزد مدیر)',
      categoryLabel: 'دسته‌بندی هنر',
      nameFaLabel: 'نام محصول (فارسی)',
      nameEnLabel: 'نام محصول (انگلیسی - اختیاری)',
      originFaLabel: 'ولایت / منطقه ساخت (فارسی)',
      originEnLabel: 'منطقه ساخت (انگلیسی - اختیاری)',
      materialFaLabel: 'جنس، مواد اولیه و تکنیک ساخت (فارسی)',
      materialEnLabel: 'مواد و تکنیک (انگلیسی - اختیاری)',
      dimensionsLabel: 'ابعاد و وزن دقیق',
      priceUsdLabel: 'قیمت فروش پیشنهادی (دلار USD)',
      wholesaleCostLabel: 'مبلغ خالص درخواستی تولیدکننده (دلار)',
      stockCountLabel: 'تعداد موجودی',
      availabilityLabel: 'وضعیت آماده‌سازی',
      craftNoteFaLabel: 'توضیح کوتاه درباره هنر ساخت (فارسی)',
      craftNoteEnLabel: 'توضیح کوتاه (انگلیسی - اختیاری)',
      fullStoryFaLabel: 'جزئیات کامل، زمان بافت و داستان اثر (فارسی)',
      fullStoryEnLabel: 'داستان کامل (انگلیسی - اختیاری)',
      imageLabel: 'تصویر نمونه کار',
      uploadPhotoButton: 'انتخاب عکس از موبایل یا کمپیوتر',
      imageUrlPlaceholder: 'یا لینک مستقیم تصویر را وارد کنید...',
      galleryLabel: 'عکس‌های بیشتر برای گالری (اختیاری)',
      addGalleryPhotoButton: 'افزودن عکس بیشتر',
      removePhotoLabel: 'حذف عکس',
      galleryHint: 'حداکثر ۴ عکس اضافی از زوایای مختلف، بافت یا بسته‌بندی. حجم عکس‌ها به‌صورت خودکار فشرده می‌شود.',
      galleryLimitNotice: 'حداکثر ۴ عکس اضافی اضافه شده است.',
      gallerySizeError: 'حجم یکی از عکس‌ها حتی پس از فشرده‌سازی زیاد است. لطفاً عکس سبک‌تری انتخاب کنید.',
      submitButton: 'ارسال نمونه کار برای تایید مدیر',
      updateButton: 'ذخیره تغییرات',
      cancelEditButton: 'انصراف از ویرایش',
      submitting: 'در حال ثبت نمونه کار...',
      submittedSuccess:
        'نمونه کار شما با تمام جزئیات ثبت شد و برای بررسی و انتشار به مدیر فروشگاه ارسال گردید.',
      myListingsTitle: 'نمونه کارهای ثبت‌شده شما',
      noListingsYet: 'شما هنوز نمونه کاری ثبت نکرده‌اید.',
      editAction: 'ویرایش',
      deleteAction: 'حذف',
      statusLabels: {
        pending: 'در انتظار تایید مدیر',
        approved: 'منتشرشده در فروشگاه',
        rejected: 'نیازمند اصلاح',
      },
    },
    adminPortal: {
      kicker: 'پنل مدیریت کل سایت',
      title: 'مدیریت مرکزی سوزن',
      subtitle:
        'کنترل کامل بر تایید، افزودن و حذف نمونه کارها، تایید دریافت پول از مشتریان، تسویه با تولیدکننده‌ها و مدیریت ارسال بین‌المللی.',
      metrics: {
        published: 'نمونه‌های منتشرشده',
        pending: 'در انتظار تایید',
        ordersCount: 'کل سفارش‌ها',
        collectedRevenue: 'پرداخت‌های تاییدشده',
        awaitingPayment: 'در انتظار واریز',
      },
      tabs: {
        orders: 'سفارش‌ها، پرداخت و ارسال',
        catalog: 'مدیریت نمونه‌ها و تایید تولیدکننده‌ها',
        customRequests: 'سفارش‌های اختصاصی و پیشنهادها',
        trust: 'نظرات مشتریان و اطمینان پرداخت',
        analytics: 'آمار بازدید و کاربران',
        settings: 'تنظیمات شماره تماس و دریافت وجه',
      },
      analytics: {
        title: 'آمار بازدیدکننده‌ها و استفاده از سایت',
        subtitle:
          'گزارش خصوصی ویژه مدیر درباره تعداد کل بازدیدها، دستگاه‌های یکتا، زبان‌های استفاده‌شده و فعالیت خریداران و صنعت‌گران.',
        refreshButton: 'به‌روزرسانی آمار',
        loading: 'در حال بارگذاری آمار بازدید...',
        totalVisitsLabel: 'کل بازدیدها',
        uniqueVisitorsLabel: 'بازدیدکننده‌های یکتا',
        todayVisitsLabel: 'بازدیدهای امروز',
        todayUniqueLabel: 'کاربران یکتای امروز',
        pwaInstallsLabel: 'استفاده از اپلیکیشن نصب‌شده',
        activeBuyersLabel: 'خریداران فعال (ثبت سفارش)',
        activeArtisansLabel: 'تولیدکننده‌های فعال',
        customRequestsCountLabel: 'سفارش‌های اختصاصی',
        reviewsAndTrustLabel: 'نظرات و تاییدیه‌های دستمزد',
        languageBreakdownTitle: 'زبان مورد استفاده بازدیدکننده‌ها',
        deviceBreakdownTitle: 'نوع دستگاه و نحوه ورود',
        mobileLabel: 'موبایل',
        desktopLabel: 'کمپیوتر',
        installedAppLabel: 'اپلیکیشن نصب‌شده',
        browserLabel: 'مرورگر وب',
        recentVisitsTitle: 'آخرین بازدیدهای ثبت‌شده',
        recentVisitsEmpty: 'هنوز بازدیدی ثبت نشده است.',
        newVisitorBadge: 'بازدیدکننده جدید',
        returningVisitorBadge: 'بازگشت مجدد',
        sampleNote: 'سهم زبان‌ها و دستگاه‌ها بر اساس ۲۵۰ بازدید اخیر محاسبه می‌شود.',
      },
      seedShowcaseButton: 'ثبت ۵ نمونه پایه در دیتابیس برای ویرایش و حذف',
      addNewProductButton: 'افزودن مستقیم نمونه جدید',
      ordersEmpty: 'هنوز سفارش بین‌المللی ثبت نشده است.',
      orderCustomerLabel: 'خریدار',
      orderAddressLabel: 'آدرس پستی مقصد',
      orderItemsLabel: 'اقلام سفارش',
      paymentMethodLabel: 'روش پرداخت انتخاب‌شده',
      paymentStatusLabel: 'وضعیت دریافت پول',
      shippingStatusLabel: 'وضعیت ارسال بسته',
      shippingCostLabel: 'هزینه ارسال (دلار)',
      shippingCostHint: 'طبق توافق با شرکت حمل‌ونقل',
      trackingCodeLabel: 'کد رهگیری DHL / پست هوایی',
      adminNotesLabel: 'یادداشت مدیر',
      saveOrderButton: 'ذخیره وضعیت سفارش',
      deleteOrderButton: 'حذف سفارش',
      contactBuyerWhatsapp: 'پیام به خریدار در واتساپ',
      paymentStatuses: {
        awaiting_payment: 'در انتظار واریز مشتری',
        paid_verified: 'پول دریافت و تایید شد',
        payout_settled: 'سهم تولیدکننده تسویه شد',
      },
      shippingStatuses: {
        pending_review: 'در انتظار بررسی',
        packed_kabul: 'بسته‌بندی در دفتر کابل',
        shipped_dhl: 'ارسال‌شده با پست بین‌المللی',
        delivered: 'تحویل داده‌شده به مشتری',
      },
      approveButton: 'تایید و انتشار در فروشگاه',
      rejectButton: 'عدم انتشار / رد',
      deleteProductButton: 'حذف کامل نمونه',
      editProductButton: 'ویرایش',
      privateProducerInfo: 'اطلاعات محرمانه تولیدکننده',
      wholesaleLabel: 'مبلغ تولیدکننده',
      contactProducerWhatsapp: 'واتساپ تولیدکننده',
      settingsTitle: 'تنظیمات تماس مدیر و راهنمای دریافت پول',
      managerWhatsappLabel: 'شماره واتساپ مدیر سایت',
      managerEmailLabel: 'ایمیل مدیر سایت',
      hesabPayNumberLabel: 'شماره حساب پی (HesabPay)',
      paymentInstructionsEnLabel: 'متن راهنمای پرداخت (انگلیسی)',
      paymentInstructionsFaLabel: 'متن راهنمای پرداخت (فارسی)',
      saveSettingsButton: 'ذخیره تنظیمات',
      savedNotice: 'تغییرات با موفقیت ذخیره شد.',
      customRequestsEmpty: 'هنوز هیچ سفارش ساخت اختصاصی از طرف مشتریان ثبت نشده است.',
      loadBuyerAndOffersButton: 'مشاهده اطلاعات خریدار و پیشنهادهای تولیدکننده‌ها',
      buyerPrivateContactLabel: 'اطلاعات تماس محرمانه خریدار',
      producerOffersLabel: 'پیشنهادهای دریافت‌شده از تولیدکننده‌ها',
      noOffersYet: 'هنوز هیچ تولیدکننده‌ای برای ساخت این سفارش اعلام آمادگی نکرده است.',
      selectOfferButton: 'انتخاب این تولیدکننده و واگذاری سفارش',
      deleteRequestButton: 'حذف سفارش اختصاصی',
      assignedArtisanLabel: 'تولیدکننده انتخاب‌شده',
      requestStatusLabel: 'وضعیت سفارش اختصاصی',
      saveRequestStatusButton: 'ذخیره وضعیت',
      reviewsSectionTitle: 'نظرات و امتیازهای خریداران',
      payoutSectionTitle: 'تاییدیه‌های مستقیم دریافت پول توسط هنرمندان و دوزندگان',
      noReviewsAdmin: 'هنوز نظری از طرف خریداران ثبت نشده است.',
      noPayoutsAdmin: 'هنوز هیچ تاییدیه دریافت دستمزدی از طرف هنرمندان ثبت نشده است.',
      loadArtisanContactButton: 'مشاهده شماره تماس محرمانه تایید',
      approveTrustButton: 'تایید و انتشار عمومی',
      rejectTrustButton: 'عدم نمایش / رد',
      deleteTrustButton: 'حذف کامل',
    },
    customRequests: {
      buyerKicker: 'سفارش ساخت اختصاصی مشتریان',
      buyerTitle: 'سفارش ساخت محصول دلخواه با جزئیات کامل',
      buyerSubtitle:
        'ابعاد، سایز، رنگ، قیمت پیشنهادی و تاریخ ساخت را ثبت کنید. هر تولیدکننده‌ای که ساخت سفارش شما را بر عهده بگیرد، سفارش فوراً به نام او بسته می‌شود و مدیر سوزن هماهنگی نهایی را انجام می‌دهد.',
      ctaScrollButton: 'ثبت سفارش ساخت اختصاصی',
      formTitle: 'فرم ثبت سفارش سفارشی مشتری',
      categoryLabel: 'دسته‌بندی محصول',
      titleLabel: 'نام یا عنوان محصول درخواستی',
      titlePlaceholder: 'مثلاً قالین دست‌باف طرح خال‌محمدی',
      dimensionsLabel: 'ابعاد محصول',
      dimensionsPlaceholder: 'مثلاً ۲۵۰ × ۱۸۰ سانتی‌متر',
      sizeLabel: 'سایز',
      sizePlaceholder: 'مثلاً بزرگ / سایز M / شماره ۷',
      colorLabel: 'رنگ محصول',
      colorPlaceholder: 'مثلاً آبی لاجوردی، سرمه‌ای و کرم طبیعی',
      targetDateLabel: 'تاریخ ساخت و تحویل مورد نظر',
      specsLabel: 'توضیحات تکمیلی (جنس مواد، طرح، گره‌بافت یا حکاکی)',
      specsPlaceholder:
        'جزئیات کامل طرح، نوع مواد اولیه، میزان ظرافت و هر نکته دیگری که تولیدکننده باید بداند...',
      budgetLabel: 'قیمت پیشنهادی (دلار USD)',
      countryLabel: 'کشور مقصد ارسال',
      referencePhotoLabel: 'عکس نمونه یا طرح پیشنهادی (اختیاری)',
      uploadPhotoButton: 'آپلود عکس نمونه',
      buyerNameLabel: 'نام شما (محرمانه نزد مدیر)',
      buyerNamePlaceholder: 'مریم اکبری',
      buyerWhatsappLabel: 'شماره واتساپ یا تلگرام شما (محرمانه نزد مدیر)',
      buyerWhatsappPlaceholder: '+49 170 1234567',
      buyerEmailLabel: 'ایمیل (اختیاری)',
      buyerEmailPlaceholder: 'maryam@example.com',
      submitButton: 'ثبت سفارش اختصاصی برای تولیدکننده‌ها',
      submitting: 'در حال ثبت سفارش...',
      validationError:
        'لطفاً عنوان، ابعاد، سایز، رنگ، قیمت، تاریخ ساخت، توضیحات، نام و شماره واتساپ یا تلگرام خود را کامل وارد کنید.',
      successMessage:
        'سفارش اختصاصی شما با تمام جزئیات ثبت شد. هر تولیدکننده‌ای که ساخت آن را بر عهده بگیرد سفارش به نام او بسته می‌شود.',
      boardTitle: 'فهرست سفارش‌های اختصاصی مشتریان',
      boardEmpty: 'در حال حاضر سفارش اختصاصی ثبت نشده است.',
      dimensionsPrefix: 'ابعاد:',
      sizePrefix: 'سایز:',
      colorPrefix: 'رنگ:',
      budgetPrefix: 'قیمت پیشنهادی:',
      destinationPrefix: 'کشور مقصد:',
      targetDatePrefix: 'تاریخ ساخت:',
      assignedToPrefix: 'سفارش بسته شد · بر عهده:',
      producerBoardKicker: 'سفارش‌های اختصاصی مشتریان',
      producerBoardTitle: 'سفارش‌های مشتریان برای تولید (با جزئیات کامل)',
      producerBoardSubtitle:
        'ابعاد، سایز، رنگ، قیمت و تاریخ ساخت هر سفارش را ببینید. هر تولیدکننده‌ای که ساخت سفارشی را بر عهده بگیرد، آن سفارش بلافاصله بسته می‌شود تا تولیدکنندگان دیگر نتوانند هم‌زمان آن را بگیرند (بدون نیاز به حساب گوگل).',
      producerBoardEmpty: 'در حال حاضر هیچ سفارش اختصاصی ثبت نشده است.',
      offerButton: 'بر عهده گرفتن ساخت (بستن سفارش)',
      cancelOfferButton: 'بستن فرم',
      offerFormTitle: 'پذیرش و بر عهده گرفتن ساخت این سفارش',
      quotedPriceLabel: 'قیمت تاییدشده ساخت (دلار USD)',
      estimatedDaysLabel: 'مدت زمان ساخت (روز)',
      offerNoteLabel: 'توضیح تولیدکننده درباره مواد و تعهد تاریخ ساخت',
      offerNotePlaceholder: 'بنویسید با چه موادی و مطابق تاریخ ساخت درخواست‌شده آماده می‌سازید...',
      submitOfferButton: 'تایید و بر عهده گرفتن سفارش (بسته شدن سفارش)',
      submittingOffer: 'در حال ثبت و بستن سفارش...',
      offerSuccessMessage:
        'سفارش به نام شما ثبت و بسته شد! مدیر سوزن از طریق راه ارتباطی ثبت‌شده با شما هماهنگ خواهد کرد.',
      offerValidationError:
        'لطفاً نام کارگاه، راه ارتباطی، قیمت، تعداد روز و توضیح کوتاه خود را وارد کنید.',
      offerSentBadge: 'شما این سفارش را بر عهده گرفتید',
      requestStatuses: {
        open: 'باز برای پذیرش تولیدکننده',
        assigned: 'بسته‌شده · واگذار به تولیدکننده',
        completed: 'تکمیل و ارسال‌شده',
        closed: 'بسته‌شده',
      },
      offerStatuses: {
        submitted: 'در انتظار بررسی مدیر',
        selected: 'پذیرفته‌شده و بسته‌شده به نام تولیدکننده',
        declined: 'لغوشده / انتخاب مورد دیگر',
      },
    },
    buyerOrders: {
      title: 'سفارش‌های بین‌المللی من',
      empty: 'شما هنوز سفارشی با این حساب ثبت نکرده‌اید.',
      close: 'بستن',
      trackingLabel: 'کد رهگیری',
    },
    about: {
      kicker: 'داستان سوزن',
      title: 'حمایت از هنر اصیل افغانستان',
      lead: 'سوزن راهی برای نمایش هنر اصیل افغانستان به جهان و پل ارتباطی میان صنعت گران و هنرپیشه های افغانی به سراسر جهان میباشد.',
      body: '',
      pillars: [
        {
          title: '۱. صدفیصد دست ساز و طبیعی',
          detail: '',
        },
        {
          title: '۲. تهیه شده از مواد و وسایل سنتی',
          detail: '',
        },
        {
          title: '۳. ارسال به اکثر کشور های دنیا',
          detail: '',
        },
      ],
    },
    footer: {
      tagline:
        'فروشگاه بین‌المللی صنایع دستی اصیل افغانستان؛ قالین دست‌باف، سوزن‌دوزی ابریشمی، جواهرات لاجورد و سفالگری سنتی با ارسال به سراسر جهان.',
      quickLinksTitle: 'دسترسی سریع',
      contactTitle: 'ارتباط مستقیم با مدیر',
      dispatchLocation: 'دفتر مرکزی و ارسال: کابل، افغانستان',
      emailAddress: 'mohammadinasrullah65@gmail.com',
      whatsappButton: 'واتساپ مدیر (+93764961324)',
      shippingTitle: 'استاندارد ارسال جهانی و اصالت',
      shippingEmblems: [
        'پست سریع DHL Express',
        'حمل هوایی بیمه‌شده',
        'گواهی اصالت دست‌ساز',
      ],
      copyright: '© ۲۰۲۶ مجموعه هنری سوزن. تمامی حقوق محفوظ است.',
    },
    pwa: {
      installButton: 'نصب اپلیکیشن',
      installIosButton: 'نصب اپلیکیشن',
      iosModalTitle: 'نصب اپلیکیشن سوزن روی آیفون و آیپد',
      iosStep1: '۱. در نوار پایین مرورگر سافاری روی دکمه اشتراک‌گذاری بزنید.',
      iosStep2: '۲. صفحه را به پایین بکشید و گزینه افزودن به صفحه اصلی را انتخاب کنید.',
      iosClose: 'بستن',
      offlineBanner: 'حالت آفلاین — نمایش اطلاعات ذخیره‌شده',
    },
    trust: {
      reviewsKicker: 'تجربه خریداران',
      reviewsTitle: 'نظرات و رضایت مشتریان',
      reviewsSubtitle:
        'دیدگاه خریداران بین‌المللی و دوستداران هنر افغانستان درباره کیفیت کار، بسته‌بندی و ارسال سفارش‌ها.',
      averageRatingLabel: 'میانگین امتیاز',
      reviewsCountLabel: 'نظر تاییدشده',
      noReviewsYet: 'هنوز نظری ثبت نشده است؛ اولین نفری باشید که نظر خود را ثبت می‌کنید.',
      writeReviewTitle: 'ثبت نظر شما درباره سوزن',
      reviewerNameLabel: 'نام شما',
      reviewerNamePlaceholder: 'مثلاً مریم اکبری',
      reviewerCountryLabel: 'شهر / کشور',
      reviewerCountryPlaceholder: 'مثلاً برلین، آلمان',
      purchasedCraftLabel: 'محصول خریداری‌شده (اختیاری)',
      purchasedCraftPlaceholder: 'مثلاً قالین خال‌محمدی یا شال خامک‌دوزی',
      ratingLabel: 'امتیاز شما',
      commentLabel: 'متن نظر شما',
      commentPlaceholder: 'تجربه خود از کیفیت کار دست هنرمندان، بسته‌بندی و ارسال را بنویسید...',
      submitReviewButton: 'ثبت نظر',
      submittingReview: 'در حال ثبت نظر...',
      reviewSuccessMessage:
        'سپاسگزاریم! نظر شما ثبت شد و پس از تایید مدیر سوزن در صفحه نمایش داده می‌شود.',
      reviewValidationError: 'لطفاً نام، شهر یا کشور و نظر خود (حداقل ۵ حرف) را وارد کنید.',
      payoutKicker: 'شفافیت و حمایت از مردان و زنان صنعت‌گر',
      payoutTitle: 'اطمینان مستقیم دوزندگان و فروشندگان از دریافت پول',
      payoutSubtitle:
        'دوزندگان، بافندگان، هنرمندان و فروشندگان در سراسر افغانستان مستقیماً به خریداران اطمینان می‌دهند که دستمزد و مبلغ فروش خود را به‌طور کامل و مطمئن دریافت کرده‌اند.',
      payoutMissionBanner:
        'سوزن برای کمک به معیشت مردان و زنان صنعت‌گر افغانستان ساخته شده است. پیام‌های مستقیم خود هنرمندان درباره دریافت دستمزدشان را اینجا بخوانید.',
      noPayoutsYet: 'تاییدیه‌های دریافت پول ثبت‌شده توسط دوزندگان و هنرمندان پس از تایید اینجا نمایش داده می‌شوند.',
      verifiedBadge: 'تایید دریافت پول توسط هنرمند',
      postPayoutCta: 'هنرمند هستید؟ تاییدیه دریافت پول خود را ثبت کنید',
      producerPayoutKicker: 'اطمینان‌بخشی مستقیم به خریداران',
      producerPayoutTitle: 'تایید دریافت پول توسط دوزنده یا فروشنده (برای اطمینان خریدار)',
      producerPayoutSubtitle:
        'اگر دوزنده، بافنده، هنرمند یا فروشنده‌ای هستید که پول کار خود را از سوزن دریافت کرده‌اید، پیام خود را ثبت کنید تا خریداران در سراسر دنیا با خیال راحت از مردان و زنان صنعت‌گر حمایت کنند.',
      artisanNameLabel: 'نام دوزنده، هنرمند یا کارگاه',
      artisanLocationLabel: 'ولایت / شهر',
      artisanLocationPlaceholder: 'مثلاً کابل، هرات، مزارشریف یا قندهار',
      craftItemLabel: 'نام کار یا محصول تحویل‌داده‌شده',
      craftItemPlaceholder: 'مثلاً لباس خامک‌دوزی یا قالین دست‌باف',
      amountNoteLabel: 'مبلغ یا توضیح پرداخت (اختیاری)',
      amountNotePlaceholder: 'مثلاً مبلغ کامل دستمزد دریافت شد',
      artisanContactLabel: 'شماره تماس یا آیدی پیام‌رسان (محرمانه برای تایید مدیر)',
      confirmationMessageLabel: 'پیام مستقیم شما به خریداران درباره دریافت پول',
      confirmationMessagePlaceholder:
        'به خریداران اطمینان بدهید که پول سفارش یا نمونه کار خود را کامل و بدون مشکل دریافت کرده‌اید...',
      submitPayoutButton: 'ارسال پیام اطمینان دریافت پول برای خریداران',
      submittingPayout: 'در حال ثبت تاییدیه...',
      payoutSuccessMessage:
        'پیام اطمینان شما ثبت شد! پس از تایید مدیر سوزن، مستقیماً برای همه خریداران نمایش داده می‌شود.',
      payoutValidationError:
        'لطفاً نام هنرمند، شهر، نام محصول، شماره تماس (حداقل ۳ حرف) و پیام اطمینان (حداقل ۵ حرف) را کامل وارد کنید.',
      myPayoutConfirmationsTitle: 'تاییدیه‌های دریافت پول ثبت‌شده شما',
      statusLabels: {
        pending: 'در انتظار تایید مدیر',
        approved: 'منتشرشده برای خریداران',
        rejected: 'مخفی / نیازمند اصلاح',
      },
    },
    communityAid: {
      kicker: 'بخش همدلی · کمک به نیازمندان',
      title: 'دست یاری برای خانواده‌های نیازمند و زنان هنرمند افغانستان',
      subtitle:
        'حتی اگر قصدی برای خرید نداشته باشید، هر کس که بخواهد در کار خیر شریک شود می‌تواند مستقیم برای تهیه بسته غذایی، نیازهای ضروری و وسایل کار خانواده‌های بی‌بضاعت و زنان بی‌سرپرست کمک کند.',
      pillarsTitle: 'کمک شما کجا مصرف می‌شود؟',
      pillars: [
        {
          title: 'بسته‌های غذایی و نیازهای ضروری',
          detail: 'تهیه آرد، روغن، برنج و مواد اولیه خوراکی برای خانواده‌هایی که در تنگدستی زندگی می‌کنند.',
        },
        {
          title: 'حمایت از زنان بی‌سرپرست و هنرمند',
          detail: 'تهیه نخ، ابریشم، سوزن و مواد اولیه تا زنان نیازمند بتوانند با دسترنج خودشان درآمد حلال داشته باشند.',
        },
        {
          title: 'رساندن مستقیم و شفاف',
          detail: 'تمامی کمک‌ها مستقیماً زیر نظر مدیر سوزن به نیازمندان می‌رسد و در صورت درخواست کمک‌کننده گزارش ارسال می‌شود.',
        },
      ],
      amountTitle: 'انتخاب مبلغ اختیاری کمک',
      customAmountLabel: 'یا مبلغ دلخواه خود را بنویسید (دلار)',
      customAmountPlaceholder: 'مثلاً ۲۵',
      anyAmountHint: 'هر مبلغی، حتی کم، می‌تواند لبخندی بر لب یک خانواده بیاورد.',
      methodsTitle: '۳ راه مطمئن برای ارسال کمک',
      methodsSubtitle: 'برای هر روش، مراحل کامل و ساده در پایین نوشته شده است.',
      hesabPayTitle: 'حساب پی (فوری و مستقیم)',
      hesabPaySubtitle: 'آسان‌ترین راه برای هموطنان داخل افغانستان و کاربران حساب پی',
      hesabPaySteps: [
        'شماره رسمی حساب پی را با زدن دکمه کپی بردارید.',
        'برنامه حساب پی (HesabPay) را باز کنید و گزینه ارسال پول را بزنید.',
        'شماره و مبلغ دلخواه خود را وارد کنید و در صورت امکان عبارت «کمک» را در یادداشت بنویسید.',
        'عکس رسید را به واتساپ (+93764961324) بفرستید تا دقیقاً برای بخش کمک به نیازمندان ثبت شود.',
      ],
      whatsappTitle: 'هماهنگی مستقیم در واتساپ',
      whatsappSubtitle: 'بهترین گزینه برای خیرین خارج از کشور یا پرسیدن سوال قبل از واریز',
      whatsappSteps: [
        'دکمه واتساپ زیر را بزنید تا پیام آماده ارسال شود.',
        'اگر نیت خاصی دارید (بسته غذایی، کمک زمستانی یا وسایل کار زنان) برای مدیر بنویسید.',
        'مدیر راحت‌ترین راه انتقال وجه برای کشور شما را می‌فرستد و پس از تحویل اطلاع می‌دهد.',
      ],
      whatsappButton: 'هماهنگی کمک در واتساپ',
      transferTitle: 'حواله بانکی یا صرافی بین‌المللی',
      transferSubtitle: 'مناسب برای هموطنان و خیرین مقیم خارج از کشور',
      transferSteps: [
        'در واتساپ (+93764961324) پیام بدهید تا مشخصات حساب بانکی یا صرافی معتبر دریافت کنید.',
        'حواله را ارسال کنید و رسید یا کد حواله را نگه دارید.',
        'عکس رسید را فقط برای مدیر بفرستید تا زمان دریافت و تحویل به نیازمند اطلاع‌رسانی شود.',
      ],
      transparencyTitle: 'تعهد امانت‌داری و شفافیت',
      transparencyBody:
        'کمک به این بخش کاملاً اختیاری و جدا از خرید محصولات فروشگاه است. هر کمک‌کننده در هر زمان می‌تواند از طریق واتساپ از وضعیت رساندن کمک خود جویا شود.',
      accountLabel: 'شماره حساب پی',
      copyButton: 'کپی',
      copiedNotice: 'کپی شد',
      whatsappMessagePrefix: 'سلام مدیر سوزن، می‌خواهم مبلغ',
      whatsappMessageGeneral: 'سلام مدیر سوزن، می‌خواهم در بخش کمک به نیازمندان سهیم شوم.',
      optionalAmountLabel: 'را برای کمک به خانواده‌های نیازمند از طریق سوزن اهدا کنم.',
    },
    security: {
      antiScamTitle: 'هشدار مهم ضد کلاهبرداری و شماره‌های رسمی سوزن',
      antiScamBody:
        'پرداخت هزینه سفارش‌ها و کمک‌های مردمی فقط از طریق دو شماره رسمی زیر انجام می‌شود. سوزن هرگز از حساب‌های ناشناس پیام نمی‌دهد و از شما نمی‌خواهد به شماره شخص دیگری پول واریز کنید.',
      officialWhatsappLabel: 'واتساپ رسمی مدیر',
      officialHesabPayLabel: 'شماره رسمی حساب پی',
      neverShareCodeNote:
        'عکس رسید پرداخت یا کد حواله را هرگز در بخش‌های عمومی نگذارید و فقط به‌صورت خصوصی به واتساپ رسمی مدیر بفرستید.',
    },
  },
  ps: {
    brandName: 'سوزن',
    nav: {
      collection: 'د پېرودونکو برخه',
      producers: 'د تولیدوونکو برخه',
      story: 'زموږ کیسه',
      contact: 'اړیکه',
      aid: 'اړمنو سره مرسته',
    },
    menu: {
      buttonLabel: 'غوراوي',
      languageLabel: 'د سایټ ژبه',
      portalsTitle: 'اصلي برخې',
      exploreTitle: 'د پلورنځي برخې',
      accountTitle: 'حساب او اپلیکیشن',
      customOrders: 'ځانګړی لاس جوړ سفارش',
      reviewsAndTrust: 'نظرونه او د پیسو ډاډ',
      reviewsLabel: 'د پېرودونکو نظرونه',
      payoutsLabel: 'د پیسو د ترلاسه کولو ډاډ',
      backToStore: 'بېرته پلورنځي ته',
    },
    bottomNav: {
      buyers: 'پېرودونکي',
      producers: 'تولیدوونکي',
      customOrder: 'ځانګړی سفارش',
    },
    sections: {
      buyersTab: 'د پېرودونکو او پیرود برخه',
      producersTab: 'د صنعتګرانو او تولیدوونکو برخه',
      adminTab: 'د مدیر عمومي کنټرول پینل',
      signIn: 'ننوتل',
      signOut: 'وتل',
      signedInAs: 'کارن:',
      myOrdersButton: 'زما سفارشونه',
    },
    langToggleLabel: 'پښتو',
    bagButton: 'کڅوړه',
    hero: {
      kicker: 'کابل · هرات · بدخشان',
      headline: 'اصیل افغاني لاسي صنایع د نړۍ هر ګوټ ته ستاسو کور ته',
      subheadline:
        'لاس اوبدل شوې قالینې، د کندهار ظریف خامک، د بدخشان لاجورد او سپین زر، او د استالف خاورین لوښي؛ نېغ په نېغه د افغان صنعتګرانو له لاسونو څخه د سوزن تر باوري مدیریت لاندې نړیوال لېږد.',
      ctaPrimary: 'محصولات وګورئ',
      ctaProducer: 'نمونه ثبت کړئ (صنعتګران)',
      imageAlt:
        'د افغانستان اصیل لاسي صنایع لکه لاجوردي قالین، د بدخشان لاجورد او سپین زر، ورېښمین خامک او د استالف خاورین منګی',
      provenance: [
        { value: '۱۰۰٪', label: 'اصلي لاس جوړ تضمین' },
        { value: '+۱۴۰', label: 'همکارې مېرمنې صنعتګرې' },
        { value: '+۴۵', label: 'هېوادونو ته لېږد' },
        { value: '۴ تر ۷ ورځې', label: 'بیمه شوی DHL لېږد' },
      ],
    },
    catalog: {
      heading: 'مشهورې نمونې',
      subheading:
        'هر اثر د سوزن د مدیر تر کتنې او تایید وروسته له خوندي نړیوال بسته بندۍ سره ټولې نړۍ ته لېږل کېږي.',
      categories: {
        all: 'ټول محصولات',
        carpets: 'لاس اوبدل شوې قالینې او گلیم',
        embroidery: 'ستن‌کاري، خامک او دودیز کالي',
        jewelry: 'د سپینو زرو او لاجوردو ګاڼې',
        pottery: 'خاورین او لرګین لوښي',
      },
      shortCategories: {
        all: 'ټول',
        carpets: 'قالینې',
        embroidery: 'خامک‌دوزي',
        jewelry: 'لاجورد ګاڼې',
        pottery: 'خاورین لوښي',
      },
      addToBag: 'کڅوړې ته یې واچوئ',
      addShort: 'زیاتول',
      addedNotice: 'زیات شو',
      viewDetails: 'بشپړ جزیات',
      usdSuffix: 'ډالر',
      emptyCategory: 'اوسمهال په دې کټګورۍ کې کوم اثر نه دی ثبت شوی.',
      artisanLabel: 'جوړوونکی:',
      searchPlaceholder: 'د هنر او لاسي صنایعو لټون...',
      filterButton: 'فلټر او ترتیب',
      clearFilters: 'فلټرونه پاکول',
      sortLabel: 'ترتیب',
      sortNewest: 'تازه',
      sortPriceAsc: 'ارزانه تر ګران',
      sortPriceDesc: 'ګران تر ارزانه',
      favoritesOnly: 'یوازې خوښ شوي',
      favoriteAdd: 'خوښو کې ساتل',
      favoriteRemove: 'له خوښو لرې کول',
      noResults: 'ستاسو د لټون سره کوم محصول ونه موندل شو.',
      resultsCount: 'آثار',
      marketplaceDivider: 'سوزن · د افغانستان د لاسي صنایعو بازارچه',
    },
    modal: {
      artisanLabel: 'صنعتګر / کارځای',
      originLabel: 'د جوړولو سیمه',
      materialLabel: 'توکي او د جوړولو هنر',
      dimensionsLabel: 'اندازه',
      stockLabel: 'شتون شمېر',
      availabilityLabel: 'د چمتووالي حالت',
      close: 'تړل',
      prevPhoto: 'مخکینی انځور',
      nextPhoto: 'راتلونکی انځور',
      photoThumbnailLabel: 'انځور',
      copyLinkButton: 'مستقیم لینک کاپي کړئ',
      linkCopiedNotice: 'لینک کاپي شو',
      shareButton: 'شریکول',
      shareWhatsappButton: 'واټساپ',
    },
    cart: {
      title: 'ستاسو د پیرود کڅوړه',
      emptyTitle: 'ستاسو کڅوړه تشه ده',
      emptyText:
        'لاس اوبدل شوې قالینې، ورېښمین خامک او د بدخشان لاجوردو ګاڼې وګورئ.',
      browseAction: 'محصولات وګورئ',
      subtotal: 'ټول مجموعه',
      shippingNote: 'د نړیوال لېږد لګښت د سفارش ثبتولو پر مهال ټاکل کېږي.',
      remove: 'لرې کول',
      proceedCheckout: 'پیرود بشپړول او سفارش ثبتول',
      closeCart: 'کڅوړه تړل',
    },
    checkout: {
      title: 'نړیوال سفارش ثبتول',
      subtitle: 'د پیسو تادیه او نړیوال لېږد نېغ په نېغه د سوزن د مدیر تر څارنې لاندې ترسره کېږي.',
      backToBag: 'بېرته کڅوړې ته',
      authNoticeTitle: 'د پېرودونکي حساب تایید',
      authNoticeText:
        'د خوندي سفارش ثبتولو او د پیسو او DHL تعقیب کوډ کتنې لپاره خپل ګوګل حساب ته ننوځئ.',
      authButton: 'له ګوګل سره ننوتل او دوام ورکول',
      fullNameLabel: 'بشپړ نوم',
      fullNamePlaceholder: 'زرغونه احمدزۍ',
      emailLabel: 'برېښنالیک (ایمیل)',
      emailPlaceholder: 'zarghuna@example.com',
      whatsappLabel: 'واټساپ شمېره',
      whatsappPlaceholder: '+49 170 1234567',
      countryLabel: 'د لېږد هېواد',
      addressLabel: 'بشپړ پته او پوستي کوډ',
      addressPlaceholder: 'کوڅه، د کور شمېره، ښار، ولایت او پوستي کوډ',
      shippingMethodLabel: 'د نړیوال لېږد طریقه',
      paymentMethodLabel: 'د پیسو تادیې طریقه او بشپړ لارښود',
      paymentGuideHeading: 'د ټاکل شوې طریقې گام په گام لارښود',
      bestForLabel: 'غوره ده لپاره',
      stepsLabel: 'د تادیې پړاوونه',
      noteLabel: 'مهمه یادونه',
      copyNumberButton: 'شمېره کاپي کړئ',
      copiedNotice: 'کاپي شوه',
      hesabPayAccountLabel: 'د حساب پی (HesabPay) شمېره',
      allGuidesToggleShow: 'د ټولو ۳ تادیې طریقو بشپړ لارښود وګورئ',
      allGuidesToggleHide: 'د تادیې لارښود پټ کړئ',
      allGuidesTitle: 'د تادیې د هرې طریقې بشپړ وضاحت او لارښود',
      paymentOptions: {
        hesabpay: {
          name: 'له حساب پی سره تادیه (۰۷۶۴۹۶۱۳۲۴)',
          shortName: 'حساب پی (HesabPay)',
          detail: 'د سوزن پلورنځي رسمي حساب پی شمېرې ته چټکه او مستقیمه تادیه',
          bestFor: 'په افغانستان کې دننه پېرودونکو او د حساب پی کاروونکو لپاره.',
          steps: [
            'لومړی خپل سفارش دلته ثبت کړئ ترڅو د سفارش کوډ (لکه SZN-12345) ترلاسه کړئ.',
            'په موبایل کې حساب پی (HesabPay) خلاص کړئ او د پیسو لېږد غوراوی وټاکئ.',
            'د سوزن رسمي شمېره (0764961324) ولیکئ او که اړتیا وي له مدیر سره یې نوم تایید کړئ.',
            'ټاکل شوې اندازه پیسې ولېږئ، د رسید عکس واخلئ او له سفارش کوډ سره یې واټساپ (+93764961324) ته ولېږئ.',
          ],
          tip: 'د لېږلو مخکې شمېره (0764961324) بیا وګورئ او رسید تر تعقیب کوډ پورې وساتئ.',
        },
        whatsapp_deposit: {
          name: 'له مدیر سره په واټساپ کې مستقیمه همغږي (+93764961324)',
          shortName: 'د مدیر واټساپ',
          detail: 'تایید شوی بل او د تادیې اسانه لارښوونې نېغ په نېغه له مدیر څخه ترلاسه کړئ',
          bestFor: 'هغه نړیوال پېرودونکي چې غواړي د پیسو لېږلو مخکې له مدیر څخه مستقیم لارښود واخلي.',
          steps: [
            'د لېږد معلومات بشپړ کړئ او سفارش ثبت کړئ ترڅو کوډ ترلاسه کړئ.',
            'په تایید پاڼه کې د واټساپ تڼۍ ووهئ.',
            'مدیر درته وروستی بل او ستاسو هېواد ته تر ټولو اسانه د تادیې طریقه درلېږي.',
            'تر تادیې وروسته رسید په همدې واټساپ کې ولېږئ ترڅو بسته بندي پیل شي.',
          ],
          tip: 'یوازې د سوزن مدیر رسمي شمېرې (+93764961324) ته باور وکړئ.',
        },
        direct_transfer: {
          name: 'نړیوال بانکي حواله یا صرافي',
          shortName: 'بانکي حواله / صرافي',
          detail: 'د سفارش تر ثبت وروسته مدیر درته د بانک یا صرافۍ معلومات درکوي',
          bestFor: 'د لویو سفارشونو (قالین، عمده پیرود) او بهر میشتو پېرودونکو لپاره.',
          steps: [
            'خپل سفارش له بشپړ پتې او واټساپ شمېرې سره ثبت کړئ.',
            'مدیر درته ستاسو د هېواد مطابق بانکي معلومات (IBAN/SWIFT) یا معتبره صرافي درلېږي.',
            'حواله وکړئ او د سفارش کوډ یا د حوالې کوډ له ځان سره وساتئ.',
            'رسید په واټساپ (+93764961324) کې مدیر ته ولېږئ؛ تر تایید وروسته بسته لېږل کېږي.',
          ],
          tip: 'د صرافۍ پټ کوډ هېڅکله په عام ځای کې مه خپروئ؛ یوازې مدیر ته یې ولېږئ.',
        },
      },
      shippingOptions: {
        dhl_express: {
          name: 'چټک نړیوال پوست DHL Express',
          eta: '۴ تر ۷ کاري ورځې · لګښت د لېږد شرکت له هوکړې وروسته ټاکل کېږي',
        },
        air_freight: {
          name: 'ثبت شوی هوايي پوست / آرامکس (Aramex)',
          eta: '۱۰ تر ۱۴ کاري ورځې · لګښت د لېږد شرکت له هوکړې وروسته ټاکل کېږي',
        },
      },
      shippingQuotedLabel: 'د مدیر لخوا ټاکل کېږي',
      shippingQuotedNote:
        'د لېږد وروستی لګښت د هېواد، وزن او د لېږد شرکت سره د هوکړه شوي نرخ پر بنسټ د مدیر لخوا ټاکل کېږي.',
      orderSummary: 'د سفارش لنډیز',
      subtotalLabel: 'د محصولاتو مجموعه',
      shippingLabel: 'نړیوال لېږد لګښت',
      totalLabel: 'اوسنۍ مجموعه (بې له لېږد لګښته)',
      submitOrder: 'سفارش تایید او ثبتول',
      submitting: 'سفارش ثبتېږي...',
      validationError: 'مهرباني وکړئ د نړیوال لېږد ټول اړین معلومات بشپړ کړئ.',
      countries: [
        'United States (متحده ایالات)',
        'United Kingdom (بریتانیا)',
        'Germany (جرمني)',
        'Canada (کاناډا)',
        'Australia (اسټرالیا)',
        'United Arab Emirates (متحده عربي امارات)',
        'France (فرانسه)',
        'Netherlands (هالنډ)',
        'Switzerland (سویس)',
        'Sweden (سویډن)',
        'Japan (جاپان)',
        'Turkey (ترکیه)',
        'د نړۍ نور هېوادونه',
      ],
      confirmation: {
        kicker: 'ستاسو سفارش ثبت شو',
        title: 'د افغان صنعتګرانو له ملاتړ څخه مننه',
        message:
          'ستاسو سفارش د سوزن په مرکزي سیسټم کې ثبت شو. مدیر به له تاسو سره د واټساپ (+93764961324) او ایمیل له لارې اړیکه ونیسي.',
        orderNumberLabel: 'د سفارش کوډ',
        destinationLabel: 'د لېږد هېواد',
        carrierLabel: 'د لېږد طریقه',
        paymentMethodLabel: 'د تادیې طریقه',
        managerContactLabel: 'د مدیر واټساپ',
        nextStepsTitle: 'د تادیې بشپړولو لارښود',
        whatsappFollowup: 'مدیر ته په واټساپ کې د سفارش کوډ ولېږئ',
        continueShopping: 'بېرته پلورنځي ته',
      },
    },
    producerPortal: {
      kicker: 'لومړۍ برخه · تولیدوونکي او صنعتګران',
      title: 'د صنعتګرانو د نمونو ثبتولو برخه',
      subtitle:
        'په ټول افغانستان کې ګران صنعتګران، قالین اوبدونکي، خامک‌دوزان، زرګران او کلالان پرته له ګوګل حساب څخه یوازې د واټساپ، ټیلیګرام، انسټاګرام، فیسبوک یا ټیلیفون شمېرې په وسیله خپلې نمونې ثبتولی شي.',
      optionalGoogleNote: 'اختیاري: که ګوګل حساب لرئ ننوتلی شئ ترڅو مو نمونې پر هر موبایل خوندي وي.',
      signInButton: 'له ګوګل سره ننوتل (اختیاري)',
      contactPlatformLabel: 'له مدیر سره د اړیکې لپاره ستاسو غوره پیغام‌رسونکی',
      contactPlatforms: {
        whatsapp: 'واټساپ (WhatsApp)',
        telegram: 'ټیلیګرام (Telegram)',
        instagram: 'انسټاګرام (Instagram)',
        facebook: 'فیسبوک (Facebook)',
        phone: 'مستقیم ټیلیفون',
        google: 'ګوګل حساب',
      },
      contactHandlePlaceholder: {
        whatsapp: '0701234567 یا +93701234567',
        telegram: '@username یا د ټیلیګرام شمېره',
        instagram: '@page_name',
        facebook: 'د فیسبوک نوم یا لینک',
        phone: '0701234567',
        google: 'example@gmail.com',
      },
      formTitle: 'نوې لاس جوړه شوې نمونه ثبت کړئ',
      editTitle: 'د نمونې سمول',
      artisanNameLabel: 'د صنعتګر یا کارځای نوم',
      artisanWhatsappLabel: 'د اړیکې شمېره یا آیډي (یوازې مدیر ته پټ ساتل کېږي)',
      categoryLabel: 'د هنر کټګوري',
      nameFaLabel: 'د محصول نوم (پښتو / دري)',
      nameEnLabel: 'د محصول نوم (انګلیسي - اختیاري)',
      originFaLabel: 'د جوړولو ولایت / سیمه (پښتو / دري)',
      originEnLabel: 'د جوړولو سیمه (انګلیسي - اختیاري)',
      materialFaLabel: 'توکي او د جوړولو طریقه (پښتو / دري)',
      materialEnLabel: 'توکي او طریقه (انګلیسي - اختیاري)',
      dimensionsLabel: 'اندازه او وزن',
      priceUsdLabel: 'د پلور وړاندیز شوې بیه (ډالر USD)',
      wholesaleCostLabel: 'د تولیدوونکي خالصه برخه (ډالر)',
      stockCountLabel: 'شتون شمېر',
      availabilityLabel: 'د چمتووالي حالت',
      craftNoteFaLabel: 'د هنر په اړه لنډ معلومات (پښتو / دري)',
      craftNoteEnLabel: 'لنډ معلومات (انګلیسي - اختیاري)',
      fullStoryFaLabel: 'بشپړ جزیات او د کار کیسه (پښتو / دري)',
      fullStoryEnLabel: 'بشپړه کیسه (انګلیسي - اختیاري)',
      imageLabel: 'د نمونې انځور',
      uploadPhotoButton: 'له موبایل یا کمپیوټر څخه انځور غوره کړئ',
      imageUrlPlaceholder: 'یا د انځور لینک دلته ولیکئ...',
      galleryLabel: 'د ګالري لپاره نور انځورونه (اختیاري)',
      addGalleryPhotoButton: 'نور انځورونه اضافه کړئ',
      removePhotoLabel: 'انځور لرې کول',
      galleryHint: 'تر ۴ اضافي انځورونو پورې له بېلابېلو اړخونو څخه. حجم یې په اتومات ډول کمېږي.',
      galleryLimitNotice: 'تر ټولو ډېر ۴ اضافي انځورونه اضافه شوي دي.',
      gallerySizeError: 'د یوه انځور حجم له کمولو وروسته هم ډېر و. مهرباني وکړئ بل کوچنی انځور غوره کړئ.',
      submitButton: 'د مدیر تایید ته نمونه ولېږئ',
      updateButton: 'بدلونونه خوندي کول',
      cancelEditButton: 'سمون لغوه کول',
      submitting: 'نمونه ثبتېږي...',
      submittedSuccess:
        'ستاسو لاس جوړه شوې نمونه له ټولو جزیاتو سره ثبت شوه او د سوزن مدیر ته د کتنې لپاره ولېږل شوه.',
      myListingsTitle: 'ستاسو ثبت شوې نمونې',
      noListingsYet: 'تاسو تر اوسه کومه نمونه نه ده ثبت کړې.',
      editAction: 'سمول',
      deleteAction: 'حذف',
      statusLabels: {
        pending: 'د مدیر تایید ته منتظر',
        approved: 'په پلورنځي کې خپره شوې',
        rejected: 'سمون ته اړتیا لري',
      },
    },
    adminPortal: {
      kicker: 'د مدیر مرکزي پینل',
      title: 'د سوزن مرکزي اداره',
      subtitle:
        'د نمونو تایید، زیاتول او حذفول، د پېرودونکو د پیسو تایید، تولیدوونکو ته تصفیه او د نړیوال لېږد مدیریت.',
      metrics: {
        published: 'خپرې شوې نمونې',
        pending: 'د تایید په تمه',
        ordersCount: 'ټول سفارشونه',
        collectedRevenue: 'تایید شوې پیسې',
        awaitingPayment: 'د پیسو په تمه',
      },
      tabs: {
        orders: 'سفارشونه، پیسې او لېږد',
        catalog: 'نمونې او د تولیدوونکو تایید',
        customRequests: 'ځانګړي سفارشونه او وړاندیزونه',
        trust: 'نظرونه او د پیسو ډاډ',
        analytics: 'د لیدونکو او کاروونکو شمېر',
        settings: 'د مدیر اړیکې او پیسو تنظیمات',
      },
      analytics: {
        title: 'د لیدونکو او کاروونکو احصایه',
        subtitle:
          'یوازې د مدیر لپاره ځانګړی راپور چې د ټولو لیدنو شمېر، بېل لیدونکي، کارول شوې ژبې او د پېرودونکو او صنعتګرانو فعالیت ښيي.',
        refreshButton: 'شمېرې تازه کول',
        loading: 'د لیدونکو شمېرې پورته کېږي...',
        totalVisitsLabel: 'ټولې لیدنې',
        uniqueVisitorsLabel: 'بېل لیدونکي / موبایلونه',
        todayVisitsLabel: 'د نن ورځې لیدنې',
        todayUniqueLabel: 'د نن بېل لیدونکي',
        pwaInstallsLabel: 'د نصب شوي اپلیکیشن کارول',
        activeBuyersLabel: 'فعال پېرودونکي',
        activeArtisansLabel: 'فعال صنعتګران',
        customRequestsCountLabel: 'ځانګړي سفارشونه',
        reviewsAndTrustLabel: 'نظرونه او د پیسو تاییدونه',
        languageBreakdownTitle: 'د لیدونکو کارول شوې ژبه',
        deviceBreakdownTitle: 'د وسیله او اپلیکیشن ډول',
        mobileLabel: 'موبایل',
        desktopLabel: 'کمپیوټر',
        installedAppLabel: 'نصب شوی اپلیکیشن',
        browserLabel: 'ویب براوزر',
        recentVisitsTitle: 'وروستۍ ثبت شوې لیدنې',
        recentVisitsEmpty: 'تر اوسه کومه لیدنه نه ده ثبت شوې.',
        newVisitorBadge: 'نوی لیدونکی',
        returningVisitorBadge: 'بیا راغلی',
        sampleNote: 'د ژبې او موبایل فیصدي د وروستیو ۲۵۰ لیدنو پر بنسټ حسابېږي.',
      },
      seedShowcaseButton: 'په ډیټابیس کې ۵ بنسټیزې نمونې ثبتول',
      addNewProductButton: 'نېغ په نېغه نوې نمونه زیاتول',
      ordersEmpty: 'تر اوسه کوم نړیوال سفارش نه دی ثبت شوی.',
      orderCustomerLabel: 'پېرودونکی',
      orderAddressLabel: 'د لېږد پته',
      orderItemsLabel: 'سفارش شوي توکي',
      paymentMethodLabel: 'د تادیې طریقه',
      paymentStatusLabel: 'د پیسو حالت',
      shippingStatusLabel: 'د لېږد حالت',
      shippingCostLabel: 'د لېږد لګښت (ډالر)',
      shippingCostHint: 'د لېږد شرکت نرخ مطابق',
      trackingCodeLabel: 'د DHL / هوايي تعقیب کوډ',
      adminNotesLabel: 'د مدیر یادښت',
      saveOrderButton: 'بدلونونه خوندي کول',
      deleteOrderButton: 'سفارش حذفول',
      contactBuyerWhatsapp: 'پېرودونکي ته واټساپ',
      paymentStatuses: {
        awaiting_payment: 'د پیسو په تمه',
        paid_verified: 'پیسې ترلاسه او تایید شوې',
        payout_settled: 'تولیدوونکي ته پیسې ورکړل شوې',
      },
      shippingStatuses: {
        pending_review: 'د کتنې په تمه',
        packed_kabul: 'په کابل کې بسته بندي شوی',
        shipped_dhl: 'لېږل شوی (DHL / هوايي)',
        delivered: 'پېرودونکي ته رسېدلی',
      },
      approveButton: 'تایید او خپرول',
      rejectButton: 'پټول / ردول',
      deleteProductButton: 'نمونه حذفول',
      editProductButton: 'سمول',
      privateProducerInfo: 'د تولیدوونکي پټ معلومات',
      wholesaleLabel: 'د تولیدوونکي برخه',
      contactProducerWhatsapp: 'تولیدوونکي ته واټساپ',
      settingsTitle: 'د مدیر اړیکې او د پیسو لارښوونې',
      managerWhatsappLabel: 'د مدیر واټساپ شمېره',
      managerEmailLabel: 'د مدیر ایمیل',
      hesabPayNumberLabel: 'د حساب پی (HesabPay) شمېره',
      paymentInstructionsEnLabel: 'د تادیې لارښود (انګلیسي)',
      paymentInstructionsFaLabel: 'د تادیې لارښود (فارسی / پښتو)',
      saveSettingsButton: 'تنظیمات خوندي کول',
      savedNotice: 'په بریالیتوب خوندي شو.',
      customRequestsEmpty: 'تر اوسه کوم ځانګړی سفارش نه دی ثبت شوی.',
      loadBuyerAndOffersButton: 'د پېرودونکي اړیکه او د صنعتګرانو وړاندیزونه کتل',
      buyerPrivateContactLabel: 'د پېرودونکي پټه اړیکه',
      producerOffersLabel: 'د صنعتګرانو غوښتنلیکونه',
      noOffersYet: 'تر اوسه کوم صنعتګر دې سفارش ته وړاندیز نه دی کړی.',
      selectOfferButton: 'دا صنعتګر غوره کول او سفارش سپارل',
      deleteRequestButton: 'سفارش حذفول',
      assignedArtisanLabel: 'ټاکل شوی صنعتګر',
      requestStatusLabel: 'د سفارش حالت',
      saveRequestStatusButton: 'حالت خوندي کول',
      reviewsSectionTitle: 'د پېرودونکو نظرونه او ستوري',
      payoutSectionTitle: 'د صنعتګرانو د پیسو ترلاسه کولو مستقیم تاییدونه',
      noReviewsAdmin: 'تر اوسه کوم نظر نه دی ثبت شوی.',
      noPayoutsAdmin: 'تر اوسه د پیسو ترلاسه کولو کوم تایید نه دی ثبت شوی.',
      loadArtisanContactButton: 'د تایید پټه شمېره کتل',
      approveTrustButton: 'تایید او خپرول',
      rejectTrustButton: 'پټول / ردول',
      deleteTrustButton: 'بشپړ حذفول',
    },
    customRequests: {
      buyerKicker: 'د پېرودونکو ځانګړي سفارشونه',
      buyerTitle: 'په خپله خوښه د لاس جوړ محصول سفارش ورکړئ',
      buyerSubtitle:
        'اندازه، سایز، رنګ، وړاندیز شوې بیه او د جوړولو نېټه ولیکئ. هر تولیدوونکی چې ستاسو سفارش ومني، سفارش د هغه په نوم بندېږي او مدیر یې همغږي کوي.',
      ctaScrollButton: 'ځانګړی سفارش ثبت کړئ',
      formTitle: 'د ځانګړي سفارش فورم',
      categoryLabel: 'د محصول کټګوري',
      titleLabel: 'د محصول نوم یا سرلیک',
      titlePlaceholder: 'لکه د خال محمدي په طرحه ځانګړې قالین',
      dimensionsLabel: 'د محصول اندازه',
      dimensionsPlaceholder: 'لکه ۲۵۰ × ۱۸۰ سانتي متره',
      sizeLabel: 'سایز',
      sizePlaceholder: 'لکه لوی / M سایز / ۷ شمېره',
      colorLabel: 'رنګونه',
      colorPlaceholder: 'لکه لاجوردي نیلي، تیاره سور او کریم',
      targetDateLabel: 'د جوړولو او سپارلو نېټه',
      specsLabel: 'اضافي جزیات او د طرحې یادښت',
      specsPlaceholder: 'د توکو، نقشونو یا کوم بل مهم شرط بشپړ جزیات ولیکئ...',
      budgetLabel: 'وړاندیز شوې بیه (ډالر USD)',
      countryLabel: 'د لېږد هېواد',
      referencePhotoLabel: 'د نمونې انځور (اختیاري)',
      uploadPhotoButton: 'انځور پورته کول',
      buyerNameLabel: 'ستاسو نوم (مدیر ته پټ)',
      buyerNamePlaceholder: 'زرغونه احمدزۍ',
      buyerWhatsappLabel: 'ستاسو واټساپ یا ټیلیګرام (مدیر ته پټ)',
      buyerWhatsappPlaceholder: '+49 170 1234567',
      buyerEmailLabel: 'ایمیل (اختیاري)',
      buyerEmailPlaceholder: 'zarghuna@example.com',
      submitButton: 'صنعتګرانو ته ځانګړی سفارش خپرول',
      submitting: 'سفارش خپرېږي...',
      validationError:
        'مهرباني وکړئ سرلیک، اندازه، سایز، رنګ، بیه، نېټه، جزیات، خپل نوم او واټساپ بشپړ ولیکئ.',
      successMessage:
        'ستاسو ځانګړی سفارش خپور شو. هر صنعتګر چې یې ومني، سفارش ورته بندېږي او مدیر اړیکه نیسي.',
      boardTitle: 'د پېرودونکو ځانګړي سفارشونه',
      boardEmpty: 'اوسمهال کوم ځانګړی سفارش نه دی ثبت شوی.',
      dimensionsPrefix: 'اندازه:',
      sizePrefix: 'سایز:',
      colorPrefix: 'رنګ:',
      budgetPrefix: 'وړاندیز شوې بیه:',
      destinationPrefix: 'هېواد:',
      targetDatePrefix: 'د جوړولو نېټه:',
      assignedToPrefix: 'سفارش بند شو · صنعتګر:',
      producerBoardKicker: 'د پېرودونکو ځانګړي سفارشونه',
      producerBoardTitle: 'د جوړولو لپاره شته ځانګړي سفارشونه',
      producerBoardSubtitle:
        'اندازه، سایز، رنګ، بیه او نېټه وګورئ. هر تولیدوونکی چې یو سفارش ومني، سمدستي د نورو لپاره بندېږي (بې له ګوګل حسابه).',
      producerBoardEmpty: 'تر اوسه کوم ځانګړی سفارش نه دی ثبت شوی.',
      offerButton: 'سفارش منل (بندول)',
      cancelOfferButton: 'فورم تړل',
      offerFormTitle: 'د سفارش د منلو تایید',
      quotedPriceLabel: 'د جوړولو تایید شوې بیه (ډالر USD)',
      estimatedDaysLabel: 'د جوړولو ورځې',
      offerNoteLabel: 'د توکو او نېټې په اړه ژمنه',
      offerNotePlaceholder: 'ولیکئ چې په کومو توکو او کومه موده کې یې چمتو کوئ...',
      submitOfferButton: 'سفارش منل او نورو ته بندول',
      submittingOffer: 'ثبتېږي...',
      offerSuccessMessage:
        'سفارش ستاسو په نوم ثبت او بند شو! د سوزن مدیر به له تاسو سره اړیکه ونیسي.',
      offerValidationError:
        'مهرباني وکړئ د کارځای نوم، اړیکه، بیه، ورځې او یادښت ولیکئ.',
      offerSentBadge: 'تاسو منلی دی',
      requestStatuses: {
        open: 'د صنعتګر د منلو لپاره خلاص',
        assigned: 'بند شوی · صنعتګر ته سپارل شوی',
        completed: 'بشپړ شوی',
        closed: 'بند شوی',
      },
      offerStatuses: {
        submitted: 'سپارل شوی',
        selected: 'منل شوی او سپارل شوی',
        declined: 'نه دی غوره شوی',
      },
    },
    buyerOrders: {
      title: 'زما نړیوال سفارشونه',
      empty: 'تاسو تر اوسه په دې حساب کوم سفارش نه دی ثبت کړی.',
      close: 'تړل',
      trackingLabel: 'د تعقیب کوډ',
    },
    about: {
      kicker: 'د سوزن په اړه',
      title: 'د افغانستان د اصیل هنر ملاتړ',
      lead: 'سوزن نړۍ ته د افغاني اصیل هنر د ښودلو یوه لاره او د افغان صنعتګرانو او هنرپالو د نښلولو یو پل دی.',
      body: '',
      pillars: [
        {
          title: '۱. سل په سلو کې لاس جوړ او طبیعي',
          detail: '',
        },
        {
          title: '۲. له دودیزو توکو او وسایلو جوړ شوی',
          detail: '',
        },
        {
          title: '۳. د نړۍ ډېرو هېوادونو ته لېږد',
          detail: '',
        },
      ],
    },
    footer: {
      tagline:
        'د افغانستان اصیل لاسي صنایع؛ لاس اوبدل شوې قالینې، ورېښمین خامک، د لاجوردو ګاڼې او خاورین لوښي ټولې نړۍ ته.',
      quickLinksTitle: 'چټک لینکونه',
      contactTitle: 'له مدیر سره مستقیمه اړیکه',
      dispatchLocation: 'مرکزي دفتر او لېږد: کابل، افغانستان',
      emailAddress: 'mohammadinasrullah65@gmail.com',
      whatsappButton: 'د مدیر واټساپ (+93764961324)',
      shippingTitle: 'نړیوال لېږد او اصالت',
      shippingEmblems: [
        'چټک پوست DHL Express',
        'بیمه شوی هوايي لېږد',
        'د لاس جوړ اصالت سند',
      ],
      copyright: '© ۲۰۲۶ د سوزن هنري ټولنه. ټول حقونه خوندي دي.',
    },
    pwa: {
      installButton: 'اپلیکیشن نصب کړئ',
      installIosButton: 'اپلیکیشن نصب کړئ',
      iosModalTitle: 'په آیفون او آیپډ کې سوزن نصب کړئ',
      iosStep1: '۱. د سفاري په لاندې برخه کې د شریکولو تڼۍ ووهئ.',
      iosStep2: '۲. لاندې راشئ او کور پاڼې ته زیاتول غوره کړئ.',
      iosClose: 'تړل',
      offlineBanner: 'آفلاین حالت — خوندي شوي معلومات ښودل کېږي.',
    },
    trust: {
      reviewsKicker: 'د پېرودونکو نظرونه',
      reviewsTitle: 'د پېرودونکو رضایت او ستوري',
      reviewsSubtitle:
        'په بېلابېلو هېوادونو کې د پېرودونکو نظرونه د کار کیفیت، بسته بندۍ او لېږد په اړه.',
      averageRatingLabel: 'منځنی امتیاز',
      reviewsCountLabel: 'تایید شوي نظرونه',
      noReviewsYet: 'تر اوسه کوم نظر نه دی ثبت شوی؛ تاسو لومړی نظر ثبت کړئ.',
      writeReviewTitle: 'خپل نظر ولیکئ',
      reviewerNameLabel: 'ستاسو نوم',
      reviewerNamePlaceholder: 'لکه ملالۍ یا احمد',
      reviewerCountryLabel: 'ښار / هېواد',
      reviewerCountryPlaceholder: 'لکه لندن، بریتانیا',
      purchasedCraftLabel: 'پیرودل شوی محصول (اختیاري)',
      purchasedCraftPlaceholder: 'لکه خال محمدي قالین یا خامک شال',
      ratingLabel: 'ستاسو امتیاز',
      commentLabel: 'ستاسو نظر',
      commentPlaceholder: 'د صنعتګر د لاس کار، بسته بندۍ او لېږد په اړه خپله تجربه ولیکئ...',
      submitReviewButton: 'نظر ثبت کړئ',
      submittingReview: 'نظر ثبتېږي...',
      reviewSuccessMessage:
        'مننه! ستاسو نظر ثبت شو او د سوزن د مدیر تر تایید وروسته به دلته ښکاره شي.',
      reviewValidationError: 'مهرباني وکړئ نوم، ښار یا هېواد او لږ تر لږه د ۵ تورو نظر ولیکئ.',
      payoutKicker: 'د نارینه او ښځینه صنعتګرانو ملاتړ او روڼتیا',
      payoutTitle: 'د پیسو د ترلاسه کولو په اړه د ګنډونکو او پلورونکو مستقیم ډاډ',
      payoutSubtitle:
        'په ټول افغانستان کې ګنډونکي، اوبدونکي، هنرمندان او پلورونکي نېغ په نېغه پېرودونکو ته ډاډ ورکوي چې خپلې پیسې او حق الزحمه یې په بشپړه توګه ترلاسه کړې ده.',
      payoutMissionBanner:
        'سوزن د افغانستان د نارینه او ښځینه صنعتګرانو د مرستې لپاره جوړ شوی دی. دلته د پېسو د ترلاسه کولو په اړه د خپله هنرمندانو مستقیم پیغامونه ولولئ.',
      noPayoutsYet: 'د ګنډونکو او صنعتګرانو د پیسو تاییدونه به تر کتلو وروسته دلته ښکاره شي.',
      verifiedBadge: 'د صنعتګر لخوا د پیسو ترلاسه کول تایید شول',
      postPayoutCta: 'آیا صنعتګر یاست؟ د پیسو ترلاسه کول تایید کړئ',
      producerPayoutKicker: 'پېرودونکو ته مستقیم ډاډ',
      producerPayoutTitle: 'د ګنډونکي یا پلورونکي لخوا د پیسو ترلاسه کولو تایید',
      producerPayoutSubtitle:
        'که تاسو ګنډونکی، اوبدونکی، هنرمند یا پلورونکی یاست او د سوزن له لارې مو خپلې پیسې ترلاسه کړې دي، پېرودونکو ته خپل پیغام ولیکئ ترڅو دوی په پوره ډاډ له افغان صنعتګرانو ملاتړ وکړي.',
      artisanNameLabel: 'د ګنډونکي، هنرمند یا کارځای نوم',
      artisanLocationLabel: 'ولایت / ښار',
      artisanLocationPlaceholder: 'لکه کندهار، هرات، کابل یا مزارشریف',
      craftItemLabel: 'جوړ شوی یا پلورل شوی محصول',
      craftItemPlaceholder: 'لکه خامک‌دوزي کالي یا لاس اوبدل شوې قالین',
      amountNoteLabel: 'د ترلاسه شویو پیسو یادښت (اختیاري)',
      amountNotePlaceholder: 'لکه بشپړې پیسې او حق الزحمه ترلاسه شوه',
      artisanContactLabel: 'ستاسو د اړیکې شمېره یا آیډي (مدیر ته پټ)',
      confirmationMessageLabel: 'پېرودونکو ته ستاسو مستقیم پیغام',
      confirmationMessagePlaceholder:
        'پېرودونکو ته په رښتینولۍ ډاډ ورکړئ چې ستاسو د کار پیسې مو په سمه توګه ترلاسه کړې دي...',
      submitPayoutButton: 'پېرودونکو ته د پیسو ترلاسه کولو ډاډ خپور کړئ',
      submittingPayout: 'تایید لېږل کېږي...',
      payoutSuccessMessage:
        'ستاسو د پیسو د ترلاسه کولو تایید ثبت شو! د مدیر تر کتنې وروسته به ټولو پېرودونکو ته ښکاره شي.',
      payoutValidationError:
        'مهرباني وکړئ نوم، ښار، محصول، اړیکه (لږ تر لږه ۳ توري) او پیغام (لږ تر لږه ۵ توري) بشپړ ولیکئ.',
      myPayoutConfirmationsTitle: 'ستاسو ثبت شوي د پیسو تاییدونه',
      statusLabels: {
        pending: 'د مدیر تایید ته منتظر',
        approved: 'پېرودونکو ته خپور شوی',
        rejected: 'پټ / سمون ته اړتیا لري',
      },
    },
    communityAid: {
      kicker: 'د مرستې برخه · له اړمنو سره مرسته',
      title: 'د افغانستان له اړمنو کورنیو او ښځینه صنعتګرانو سره مرسته وکړئ',
      subtitle:
        'که څه هم تاسو کوم محصول نه اخلئ، هر څوک چې غواړي په خیر کار کې برخه واخلي، کولی شي نېغ په نېغه د اړمنو کورنیو لپاره د خوراکي توکو، اړتیاوو او د کار وسایلو په برخه کې مرسته وکړي.',
      pillarsTitle: 'ستاسو مرسته چیرته لګول کېږي؟',
      pillars: [
        {
          title: 'خوراکي توکي او اړین وسایل',
          detail: 'اوړه، غوړي، وریجې او اساسي خوراکي توکي نېغ په نېغه بې‌وزلو کورنیو ته رسېږي.',
        },
        {
          title: 'له کونډو او ښځینه صنعتګرانو ملاتړ',
          detail: 'د تار، ورېښمو او ستنو برابرول ترڅو اړمنې مېرمنې حلال عاید ترلاسه کړي.',
        },
        {
          title: 'مستقیم او شفاف وېش',
          detail: 'مرستې د سوزن مدیر تر څارنې لاندې مستقیم اړمنو ته رسېږي او په غوښتنه یې راپور ورکول کېږي.',
        },
      ],
      amountTitle: 'د مرستې اختیاري اندازه وټاکئ',
      customAmountLabel: 'یا خپله اندازه ولیکئ (ډالر)',
      customAmountPlaceholder: 'لکه ۲۵',
      anyAmountHint: 'هره اندازه مرسته، که لږه وي یا ډېره، یوې کورنۍ ته لویه هیلې ورکوي.',
      methodsTitle: 'د مرستې لېږلو ۳ خوندي لارې',
      methodsSubtitle: 'د هرې طریقې ساده او بشپړ لارښود لاندې لیکل شوی دی.',
      hesabPayTitle: 'حساب پی (چټک او مستقیم)',
      hesabPaySubtitle: 'په افغانستان کې دننه او د حساب پی کاروونکو لپاره تر ټولو اسانه لاره',
      hesabPaySteps: [
        'د کاپي تڼۍ په وهلو د حساب پی رسمي شمېره کاپي کړئ.',
        'حساب پی (HesabPay) خلاص کړئ او د پیسو لېږد غوراوی وټاکئ.',
        'شمېره او خپله اندازه پیسې ولیکئ او که کېږي په یادښت کې «مرسته» ولیکئ.',
        'د رسید عکس واټساپ (+93764961324) ته ولېږئ ترڅو یوازې د اړمنو لپاره ځانګړې شي.',
      ],
      whatsappTitle: 'په واټساپ کې مستقیمه همغږي',
      whatsappSubtitle: 'د بهر مېشتو مرستندویانو یا د پوښتنې لپاره غوره لاره',
      whatsappSteps: [
        'لاندې د واټساپ تڼۍ ووهئ ترڅو چمتو پیغام ولېږل شي.',
        'که کومه ځانګړې موخه لرئ (خوراکي توکي، ژمنۍ مرسته یا د کار وسایل) مدیر ته یې ولیکئ.',
        'مدیر به ستاسو هېواد ته اسانه لاره درولېږي او تر وېش وروسته به خبر درکړي.',
      ],
      whatsappButton: 'په واټساپ کې مرسته همغږي کړئ',
      transferTitle: 'بانکي حواله یا نړیواله صرافي',
      transferSubtitle: 'له هېواد څخه بهر د مرستندویانو لپاره',
      transferSteps: [
        'په واټساپ (+93764961324) پیغام ولېږئ ترڅو د بانک یا معتبرې صرافۍ معلومات ترلاسه کړئ.',
        'حواله ولېږئ او د رسید یا حوالې کوډ له ځان سره وساتئ.',
        'رسید یوازې مدیر ته واستوئ ترڅو د ترلاسه کولو او وېش خبر درکړل شي.',
      ],
      transparencyTitle: 'د امانتدارۍ او شفافیت ژمنه',
      transparencyBody:
        'دا مرستې په بشپړ ډول اختیاري او له پلورنځي څخه جلا دي. هر مرستندوی هر وخت د واټساپ له لارې د خپلې مرستې د لګښت معلومات ترلاسه کولی شي.',
      accountLabel: 'د حساب پی شمېره',
      copyButton: 'کاپي',
      copiedNotice: 'کاپي شوه',
      whatsappMessagePrefix: 'سلام د سوزن مدیره، غواړم د',
      whatsappMessageGeneral: 'سلام د سوزن مدیره، غواړم له اړمنو کورنیو سره مرسته وکړم.',
      optionalAmountLabel: 'مرسته د اړمنو کورنیو لپاره د سوزن له لارې ولېږم.',
    },
    security: {
      antiScamTitle: 'د درغلۍ پر وړاندې مهم خبرداری او رسمي شمېرې',
      antiScamBody:
        'تادیات او مرستې یوازې د لاندې دوو رسمي شمېرو له لارې ترسره کړئ. سوزن هېڅکله له ناپېژندل شویو شمېرو پیغام نه لېږي او بلې شخصي شمېرې ته د پیسو غوښتنه نه کوي.',
      officialWhatsappLabel: 'د مدیر رسمي واټساپ',
      officialHesabPayLabel: 'د حساب پی رسمي شمېره',
      neverShareCodeNote:
        'د رسید انځور یا د حوالې کوډ هېڅکله په عامه برخه کې مه خپروئ؛ یوازې رسمي واټساپ ته یې په شخصي ډول ولېږئ.',
    },
  },
};
