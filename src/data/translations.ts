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
    addToBag: string;
    addedNotice: string;
    viewDetails: string;
    usdSuffix: string;
    emptyCategory: string;
    artisanLabel: string;
  };
  modal: {
    artisanLabel: string;
    originLabel: string;
    materialLabel: string;
    dimensionsLabel: string;
    stockLabel: string;
    availabilityLabel: string;
    close: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyText: string;
    browseAction: string;
    subtotal: string;
    shippingNote: string;
    freeShippingUnlocked: string;
    freeShippingRemaining: string;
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
    paymentOptions: Record<
      PaymentMethodId,
      {
        name: string;
        detail: string;
      }
    >;
    shippingOptions: Record<
      ShippingMethodId,
      {
        name: string;
        eta: string;
        feeUsd: number;
      }
    >;
    freeLabel: string;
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
      managerContactLabel: string;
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
      settings: string;
    };
    seedShowcaseButton: string;
    addNewProductButton: string;
    ordersEmpty: string;
    orderCustomerLabel: string;
    orderAddressLabel: string;
    orderItemsLabel: string;
    paymentStatusLabel: string;
    shippingStatusLabel: string;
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
}

export const TRANSLATIONS: Record<Language, StoreCopy> = {
  en: {
    brandName: 'Soozan',
    nav: {
      collection: 'Buyers Store',
      producers: 'Producers Portal',
      story: 'Our Story',
      contact: 'Contact',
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
    langToggleLabel: 'فارسی',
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
      heading: 'Curated Artisan Collection',
      subheading:
        'Every piece is reviewed by the Soozan atelier, crafted with natural materials, and dispatched internationally with insured tracking.',
      categories: {
        all: 'All Pieces',
        carpets: 'Handwoven Carpets & Kilims',
        embroidery: 'Embroidery & Traditional Attire',
        jewelry: 'Silver & Lapis Lazuli Jewelry',
        pottery: 'Pottery & Woodcraft',
      },
      addToBag: 'Add to Bag',
      addedNotice: 'Added to Bag',
      viewDetails: 'Details',
      usdSuffix: 'USD',
      emptyCategory: 'No approved pieces currently listed in this category.',
      artisanLabel: 'Crafted by',
    },
    modal: {
      artisanLabel: 'Artisan / Workshop',
      originLabel: 'Region of Origin',
      materialLabel: 'Materials & Technique',
      dimensionsLabel: 'Dimensions',
      stockLabel: 'Available Stock',
      availabilityLabel: 'Availability',
      close: 'Close',
    },
    cart: {
      title: 'Shopping Bag',
      emptyTitle: 'Your bag is currently empty',
      emptyText:
        'Discover hand-knotted carpets, silk embroidery, and heirloom lapis lazuli pieces crafted across Afghanistan.',
      browseAction: 'Browse Collection',
      subtotal: 'Subtotal',
      shippingNote: 'Complimentary DHL Express on international orders over $500 USD.',
      freeShippingUnlocked: 'Complimentary insured DHL Express shipping unlocked.',
      freeShippingRemaining: 'Add ${amount} USD more for complimentary DHL Express.',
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
      paymentMethodLabel: 'Payment Coordination Method',
      paymentOptions: {
        whatsapp_deposit: {
          name: 'Direct Payment via Manager WhatsApp (+93764961324)',
          detail: 'Receive verified invoice & payment link directly from the Soozan manager',
        },
        direct_transfer: {
          name: 'International Bank Wire / Remittance',
          detail: 'Manager provides IBAN / Hawala details upon order confirmation',
        },
      },
      shippingOptions: {
        dhl_express: {
          name: 'DHL Express Worldwide',
          eta: '4–7 business days · Fully insured & tracked',
          feeUsd: 45,
        },
        air_freight: {
          name: 'Registered Air Mail / Aramex',
          eta: '10–14 business days · Tracked international parcel',
          feeUsd: 22,
        },
      },
      freeLabel: 'Complimentary',
      orderSummary: 'Order Summary',
      subtotalLabel: 'Subtotal',
      shippingLabel: 'International Shipping',
      totalLabel: 'Total',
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
        managerContactLabel: 'Manager WhatsApp',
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
        settings: 'Manager Contact & Payment Rules',
      },
      seedShowcaseButton: 'Load Default Showcase into Database',
      addNewProductButton: 'Add New Sample Directly',
      ordersEmpty: 'No international customer orders have been placed yet.',
      orderCustomerLabel: 'Customer',
      orderAddressLabel: 'Delivery Address',
      orderItemsLabel: 'Ordered Pieces',
      paymentStatusLabel: 'Payment Status',
      shippingStatusLabel: 'Shipping Status',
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
  },
  fa: {
    brandName: 'سوزن',
    nav: {
      collection: 'بخش مشتریان',
      producers: 'بخش تولیدکننده‌ها',
      story: 'داستان ما',
      contact: 'تماس با ما',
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
    langToggleLabel: 'English',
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
      heading: 'گنجینه صنایع دستی سوزن',
      subheading:
        'تمامی آثار پس از بررسی و تایید مدیر مجموعه سوزن با بسته‌بندی امن بین‌المللی به سراسر دنیا ارسال می‌شوند.',
      categories: {
        all: 'همه آثار',
        carpets: 'قالین و گلیم دست‌باف',
        embroidery: 'سوزن‌دوزی و لباس‌های سنتی',
        jewelry: 'جواهرات نقره و سنگ لاجورد',
        pottery: 'ظروف سفالی و چوبی',
      },
      addToBag: 'افزودن به سبد خرید',
      addedNotice: 'به سبد اضافه شد',
      viewDetails: 'جزئیات اثر',
      usdSuffix: 'دلار',
      emptyCategory: 'در حال حاضر اثری در این دسته‌بندی ثبت نشده است.',
      artisanLabel: 'اثر هنرمند:',
    },
    modal: {
      artisanLabel: 'هنرمند / کارگاه',
      originLabel: 'خاستگاه اثر',
      materialLabel: 'مواد و تکنیک ساخت',
      dimensionsLabel: 'ابعاد',
      stockLabel: 'تعداد موجود',
      availabilityLabel: 'وضعیت موجودی',
      close: 'بستن',
    },
    cart: {
      title: 'سبد خرید شما',
      emptyTitle: 'سبد خرید شما خالی است',
      emptyText:
        'از قالین‌های دست‌باف، سوزن‌دوزی‌های ابریشمی و جواهرات لاجورد بدخشان دیدن کنید.',
      browseAction: 'مشاهده محصولات',
      subtotal: 'جمع کل',
      shippingNote: 'ارسال رایگان با DHL Express برای سفارش‌های بالای ۵۰۰ دلار.',
      freeShippingUnlocked: 'ارسال بین‌المللی رایگان DHL Express برای شما فعال شد.',
      freeShippingRemaining: 'با افزودن ${amount} دلار دیگر، ارسال DHL Express رایگان می‌شود.',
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
      paymentMethodLabel: 'روش هماهنگی و پرداخت وجه',
      paymentOptions: {
        whatsapp_deposit: {
          name: 'هماهنگی پرداخت مستقیم با مدیر در واتساپ (+93764961324)',
          detail: 'دریافت صورت‌حساب تاییدشده و شماره حساب/حواله مستقیماً از مدیر سایت',
        },
        direct_transfer: {
          name: 'حواله بانکی یا صرافی بین‌المللی',
          detail: 'ارسال مشخصات حساب بانکی یا صرافی پس از ثبت سفارش توسط مدیر',
        },
      },
      shippingOptions: {
        dhl_express: {
          name: 'پست سریع بین‌المللی DHL Express',
          eta: '۴ تا ۷ روز کاری · دارای بیمه و کد رهگیری',
          feeUsd: 45,
        },
        air_freight: {
          name: 'پست هوایی سفارشی / آرامکس (Aramex)',
          eta: '۱۰ تا ۱۴ روز کاری · بسته هوایی با رهگیری',
          feeUsd: 22,
        },
      },
      freeLabel: 'رایگان',
      orderSummary: 'خلاصه سفارش',
      subtotalLabel: 'جمع محصولات',
      shippingLabel: 'هزینه ارسال بین‌المللی',
      totalLabel: 'مبلغ نهایی',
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
        managerContactLabel: 'واتساپ مدیر فروشگاه',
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
        settings: 'تنظیمات شماره تماس و دریافت وجه',
      },
      seedShowcaseButton: 'ثبت ۵ نمونه پایه در دیتابیس برای ویرایش و حذف',
      addNewProductButton: 'افزودن مستقیم نمونه جدید',
      ordersEmpty: 'هنوز سفارش بین‌المللی ثبت نشده است.',
      orderCustomerLabel: 'خریدار',
      orderAddressLabel: 'آدرس پستی مقصد',
      orderItemsLabel: 'اقلام سفارش',
      paymentStatusLabel: 'وضعیت دریافت پول',
      shippingStatusLabel: 'وضعیت ارسال بسته',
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
  },
};
