import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  HandHeart,
  ImagePlus,
  Lock,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { HelpGuideButton } from './HelpGuideButton';
import { signInWithGoogle } from '../lib/firebase';
import { getLocalizedText, isRtlLanguage } from '../lib/i18n';
import {
  claimCustomRequestWithOffer,
  compressImageFile,
  createPayoutConfirmationWithContact,
  createProductWithContact,
  deleteProductListing,
  getOrCreateSocialProducerId,
  getPrivateProducerContact,
  loadGuestOfferRequestIds,
  loadGuestPayoutConfirmations,
  loadGuestSubmissions,
  MAX_GALLERY_IMAGE_CHARS,
  MAX_GALLERY_PHOTOS,
  sanitizeDocId,
  saveGuestOfferRequestId,
  saveGuestPayoutConfirmation,
  saveGuestSubmission,
  updateProductListing,
} from '../lib/firestoreStore';
import {
  CategoryId,
  ContactPlatform,
  CustomRequest,
  Language,
  PayoutConfirmation,
  Product,
} from '../types/store';

export type ProducerTab = 'sample' | 'customOrders' | 'payouts';

interface ProducerPortalProps {
  lang: Language;
  copy: StoreCopy;
  user: User | null;
  isAdmin: boolean;
  myProducts: Product[];
  approvedProducts: Product[];
  customRequests: CustomRequest[];
  approvedPayoutConfirmations: PayoutConfirmation[];
  myPayoutConfirmations: PayoutConfirmation[];
  initialTab?: ProducerTab;
  initialTabKey?: number;
}

const PRODUCER_PROFILE_STORAGE_KEY = 'soozan_producer_profile_v1';

interface SavedProducerProfile {
  artisanName: string;
  contactPlatform: ContactPlatform;
  artisanContactHandle: string;
}

function loadSavedProducerProfile(): SavedProducerProfile {
  try {
    const raw = localStorage.getItem(PRODUCER_PROFILE_STORAGE_KEY);
    if (!raw) {
      return { artisanName: '', contactPlatform: 'whatsapp', artisanContactHandle: '' };
    }
    const parsed = JSON.parse(raw) as Partial<SavedProducerProfile>;
    const validPlatform = CONTACT_PLATFORMS.includes(parsed.contactPlatform as ContactPlatform)
      ? (parsed.contactPlatform as ContactPlatform)
      : 'whatsapp';
    return {
      artisanName: typeof parsed.artisanName === 'string' ? parsed.artisanName : '',
      contactPlatform: validPlatform,
      artisanContactHandle:
        typeof parsed.artisanContactHandle === 'string' ? parsed.artisanContactHandle : '',
    };
  } catch {
    return { artisanName: '', contactPlatform: 'whatsapp', artisanContactHandle: '' };
  }
}

function saveProducerProfile(profile: SavedProducerProfile): void {
  try {
    localStorage.setItem(PRODUCER_PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors
  }
}

function ensureMinLength(value: string, minLen: number, suffix: string): string {
  const trimmed = value.trim();
  if (trimmed.length >= minLen) return trimmed;
  const combined = `${trimmed} ${suffix}`.trim();
  return combined.length >= minLen ? combined : combined.padEnd(minLen, '.');
}

const SAMPLE_PRESET_IMAGES: Record<Exclude<CategoryId, 'all'>, string> = {
  carpets: '/src/assets/images/product_carpet_khalmohammadi_1796371361390.jpg',
  embroidery: '/src/assets/images/product_embroidery_kandahari_1796371361209.jpg',
  jewelry: '/src/assets/images/product_jewelry_lapis_silver_1796371362661.jpg',
  pottery: '/src/assets/images/product_pottery_istalif_wood_1796371362423.jpg',
};

const CONTACT_PLATFORMS: ContactPlatform[] = [
  'whatsapp',
  'telegram',
  'instagram',
  'facebook',
  'phone',
];

export function ProducerPortal({
  lang,
  copy,
  user,
  isAdmin,
  myProducts,
  approvedProducts,
  customRequests,
  approvedPayoutConfirmations,
  myPayoutConfirmations,
  initialTab = 'sample',
  initialTabKey = 0,
}: ProducerPortalProps) {
  const initialProfile = useMemo(() => loadSavedProducerProfile(), []);
  const [activeTab, setActiveTab] = useState<ProducerTab>(initialTab);
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, initialTabKey]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const [guestSubmissions, setGuestSubmissions] = useState<Product[]>(() =>
    loadGuestSubmissions()
  );
  const [guestPayouts, setGuestPayouts] = useState<PayoutConfirmation[]>(() =>
    loadGuestPayoutConfirmations()
  );
  const [claimedRequestIds, setClaimedRequestIds] = useState<string[]>(() =>
    loadGuestOfferRequestIds()
  );
  const [activeClaimRequestId, setActiveClaimRequestId] = useState<string | null>(null);
  const [claimArtisanName, setClaimArtisanName] = useState('');
  const [claimPlatform, setClaimPlatform] = useState<ContactPlatform>(
    initialProfile.contactPlatform
  );
  const [claimContactHandle, setClaimContactHandle] = useState('');
  const [claimPriceUsd, setClaimPriceUsd] = useState('');
  const [claimDays, setClaimDays] = useState('21');
  const [claimNote, setClaimNote] = useState('');
  const [claiming, setClaiming] = useState(false);
  const [claimErrorMsg, setClaimErrorMsg] = useState('');
  const [claimSuccessMsg, setClaimSuccessMsg] = useState('');

  // Payout confirmation state
  const [payoutArtisanName, setPayoutArtisanName] = useState(initialProfile.artisanName);
  const [payoutLocation, setPayoutLocation] = useState('');
  const [payoutCraftItem, setPayoutCraftItem] = useState('');
  const [payoutAmountNote, setPayoutAmountNote] = useState('');
  const [payoutPlatform, setPayoutPlatform] = useState<ContactPlatform>(
    initialProfile.contactPlatform
  );
  const [payoutContactHandle, setPayoutContactHandle] = useState(
    initialProfile.artisanContactHandle
  );
  const [payoutMessage, setPayoutMessage] = useState('');
  const [submittingPayout, setSubmittingPayout] = useState(false);
  const [payoutErrorMsg, setPayoutErrorMsg] = useState('');
  const [payoutSuccessMsg, setPayoutSuccessMsg] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [category, setCategory] = useState<Exclude<CategoryId, 'all'>>('carpets');
  const [artisanName, setArtisanName] = useState(initialProfile.artisanName);
  const [contactPlatform, setContactPlatform] = useState<ContactPlatform>(
    initialProfile.contactPlatform
  );
  const [artisanContactHandle, setArtisanContactHandle] = useState(
    initialProfile.artisanContactHandle
  );
  const [nameFa, setNameFa] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [originFa, setOriginFa] = useState('');
  const [originEn, setOriginEn] = useState('');
  const [materialFa, setMaterialFa] = useState('');
  const [materialEn, setMaterialEn] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [priceUsd, setPriceUsd] = useState('180');
  const [wholesaleCostUsd, setWholesaleCostUsd] = useState('140');
  const [stockCount, setStockCount] = useState('1');
  const [availability, setAvailability] = useState(
    lang === 'ps' ? 'د لېږلو لپاره چمتو' : lang === 'fa' ? 'آماده ارسال' : 'Ready for Dispatch'
  );
  const [craftNoteFa, setCraftNoteFa] = useState('');
  const [craftNoteEn, setCraftNoteEn] = useState('');
  const [fullStoryFa, setFullStoryFa] = useState('');
  const [fullStoryEn, setFullStoryEn] = useState('');
  const [imageUrl, setImageUrl] = useState(SAMPLE_PRESET_IMAGES.carpets);
  const [galleryUrls, setGalleryUrls] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Merge Google-authenticated listings with local social/WhatsApp/Telegram submissions (auto-detecting approved status)
  const displayedListings = useMemo(() => {
    if (user) return myProducts;
    const approvedIds = new Set(approvedProducts.map((p) => p.id));
    return guestSubmissions.map((item) =>
      approvedIds.has(item.id) ? { ...item, status: 'approved' as const } : item
    );
  }, [user, myProducts, guestSubmissions, approvedProducts]);

  const displayedPayoutConfirmations = useMemo(() => {
    if (user) return myPayoutConfirmations;
    const approvedIds = new Set(approvedPayoutConfirmations.map((p) => p.id));
    return guestPayouts.map((item) =>
      approvedIds.has(item.id) ? { ...item, status: 'approved' as const } : item
    );
  }, [user, myPayoutConfirmations, guestPayouts, approvedPayoutConfirmations]);

  const resetForm = (keepArtisanProfile = false) => {
    setEditingId(null);
    if (!keepArtisanProfile) {
      setArtisanName('');
      setArtisanContactHandle('');
    }
    setNameFa('');
    setNameEn('');
    setOriginFa('');
    setOriginEn('');
    setMaterialFa('');
    setMaterialEn('');
    setDimensions('');
    setPriceUsd('180');
    setWholesaleCostUsd('140');
    setStockCount('1');
    setAvailability(
      lang === 'ps' ? 'د لېږلو لپاره چمتو' : lang === 'fa' ? 'آماده ارسال' : 'Ready for Dispatch'
    );
    setCraftNoteFa('');
    setCraftNoteEn('');
    setFullStoryFa('');
    setFullStoryEn('');
    setImageUrl(SAMPLE_PRESET_IMAGES[category]);
    setGalleryUrls([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    if (galleryInputRef.current) {
      galleryInputRef.current.value = '';
    }
  };

  const handlePhotoUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      setErrorMsg('');
      const compressed = await compressImageFile(file, 900, 0.78);
      if (compressed.length <= 340000) {
        setImageUrl(compressed);
        return;
      }
      const smaller = await compressImageFile(file, 700, 0.64);
      if (smaller.length <= 340000) {
        setImageUrl(smaller);
        return;
      }
      const compact = await compressImageFile(file, 540, 0.52);
      setImageUrl(compact);
    } catch {
      setErrorMsg(
        lang === 'ps'
          ? 'د انځور په پروسس کې ستونزه راغله. مهرباني وکړئ بل انځور غوره کړئ.'
          : lang === 'fa'
            ? 'خطا در پردازش تصویر. لطفاً عکس دیگری انتخاب کنید.'
            : 'Could not process this image file. Please try another photo.'
      );
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleGalleryUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    if (selectedFiles.length === 0) return;

    const remainingSlots = MAX_GALLERY_PHOTOS - galleryUrls.length;
    if (remainingSlots <= 0) {
      setErrorMsg(copy.producerPortal.galleryLimitNotice);
      if (galleryInputRef.current) galleryInputRef.current.value = '';
      return;
    }

    const toProcess = selectedFiles.slice(0, remainingSlots);
    const added: string[] = [];
    let skippedOversize = false;

    setErrorMsg('');
    try {
      for (const file of toProcess) {
        const candidates: Array<[number, number]> = [
          [720, 0.68],
          [600, 0.56],
          [480, 0.45],
        ];
        let accepted = '';
        for (const [dim, q] of candidates) {
          const compressed = await compressImageFile(file, dim, q);
          if (compressed.length <= MAX_GALLERY_IMAGE_CHARS) {
            accepted = compressed;
            break;
          }
        }
        if (accepted) {
          added.push(accepted);
        } else {
          skippedOversize = true;
        }
      }
      if (added.length > 0) {
        setGalleryUrls((prev) => [...prev, ...added].slice(0, MAX_GALLERY_PHOTOS));
      }
      if (skippedOversize) {
        setErrorMsg(copy.producerPortal.gallerySizeError);
      }
    } catch {
      setErrorMsg(copy.producerPortal.gallerySizeError);
    } finally {
      if (galleryInputRef.current) {
        galleryInputRef.current.value = '';
      }
    }
  };

  const handleRemoveGalleryPhoto = (indexToRemove: number) => {
    setGalleryUrls((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleEditStart = async (product: Product) => {
    setActiveTab('sample');
    setShowOptionalDetails(true);
    setEditingId(product.id);
    setCategory(product.category);
    setArtisanName(product.artisanName ?? '');
    setNameFa(product.name.fa);
    setNameEn(product.name.en);
    setOriginFa(product.origin.fa);
    setOriginEn(product.origin.en);
    setMaterialFa(product.material.fa);
    setMaterialEn(product.material.en);
    setDimensions(getLocalizedText(product.dimensions, lang));
    setPriceUsd(String(product.priceUsd));
    setStockCount(String(product.stockCount ?? 1));
    setAvailability(getLocalizedText(product.availability, lang));
    setCraftNoteFa(product.craftNote.fa);
    setCraftNoteEn(product.craftNote.en);
    setFullStoryFa(product.fullStory.fa);
    setFullStoryEn(product.fullStory.en);
    setImageUrl(product.imageUrl);
    setGalleryUrls(product.galleryUrls ?? []);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const contact = await getPrivateProducerContact(product.id);
      if (contact) {
        setContactPlatform(contact.contactPlatform);
        setArtisanContactHandle(contact.artisanWhatsapp);
        setWholesaleCostUsd(String(contact.wholesaleCostUsd));
      }
    } catch {
      // Ignore if private doc unavailable
    }

    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const rawNameFa = (nameFa || nameEn).trim();
    const rawNameEn = (nameEn || nameFa).trim();
    const finalNameFa = ensureMinLength(rawNameFa, 2, 'دست‌ساز');
    const finalNameEn = ensureMinLength(rawNameEn, 2, 'Craft');
    const finalOriginFa = ensureMinLength(originFa || originEn || 'افغانستان', 2, 'افغانستان');
    const finalOriginEn = ensureMinLength(originEn || originFa || 'Afghanistan', 2, 'Afghanistan');
    const finalMaterialFa = ensureMinLength(
      materialFa || materialEn || 'مواد طبیعی دست‌ساز',
      2,
      'طبیعی'
    );
    const finalMaterialEn = ensureMinLength(
      materialEn || materialFa || 'Authentic Natural Craft',
      2,
      'Craft'
    );
    const finalCraftNoteFa = ensureMinLength(
      craftNoteFa || craftNoteEn || fullStoryFa || finalNameFa,
      5,
      '— اثر دست‌ساز اصیل'
    );
    const finalCraftNoteEn = ensureMinLength(
      craftNoteEn || craftNoteFa || fullStoryEn || finalNameEn,
      5,
      '— Handmade Afghan Craft'
    );
    const finalStoryFa = ensureMinLength(fullStoryFa || finalCraftNoteFa, 5, '— اثر دست‌ساز اصیل');
    const finalStoryEn = ensureMinLength(
      fullStoryEn || finalCraftNoteEn,
      5,
      '— Handmade Afghan Craft'
    );
    const finalDimensions = (
      dimensions || (lang === 'ps' ? 'معیاري' : lang === 'fa' ? 'استاندارد' : 'Standard')
    ).trim();
    const finalImage = imageUrl.trim() || SAMPLE_PRESET_IMAGES[category];
    const finalPrice = Number(priceUsd);
    const trimmedArtisan = artisanName.trim();
    const trimmedContact = artisanContactHandle.trim();

    if (
      trimmedArtisan.length < 2 ||
      (!editingId && trimmedContact.length < 3) ||
      rawNameFa.length < 2 ||
      !Number.isFinite(finalPrice) ||
      finalPrice <= 0
    ) {
      setErrorMsg(
        lang === 'ps'
          ? 'مهرباني وکړئ د صنعتګر نوم (لږ تر لږه ۲ توري)، د اړیکې شمېره یا آیډي (لږ تر لږه ۳ توري)، د محصول نوم (لږ تر لږه ۲ توري) او سمه بیه ولیکئ.'
          : lang === 'fa'
            ? 'لطفاً نام هنرمند (حداقل ۲ حرف)، شماره تماس یا آیدی پیام‌رسان (حداقل ۳ حرف)، نام محصول (حداقل ۲ حرف) و قیمت معتبر وارد کنید.'
            : 'Please enter artisan name (2+ chars), contact handle (3+ chars), piece name (2+ chars), and a valid USD price.'
      );
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const activeProducerId =
        user && user.emailVerified ? user.uid : getOrCreateSocialProducerId();

      if (editingId && user) {
        await updateProductListing(editingId, {
          artisanName: trimmedArtisan,
          category,
          nameEn: finalNameEn,
          nameFa: finalNameFa,
          originEn: finalOriginEn,
          originFa: finalOriginFa,
          materialEn: finalMaterialEn,
          materialFa: finalMaterialFa,
          dimensionsEn: finalDimensions,
          dimensionsFa: finalDimensions,
          craftNoteEn: finalCraftNoteEn,
          craftNoteFa: finalCraftNoteFa,
          fullStoryEn: finalStoryEn,
          fullStoryFa: finalStoryFa,
          availabilityEn: ensureMinLength(availability || 'Ready for Dispatch', 2, 'Ready'),
          availabilityFa: ensureMinLength(availability || 'آماده ارسال', 2, 'آماده'),
          priceUsd: finalPrice,
          stockCount: Math.max(0, Number(stockCount) || 1),
          imageUrl: finalImage,
          galleryUrls,
          status: isAdmin ? 'approved' : 'pending',
        });
        resetForm(false);
      } else {
        const productId = sanitizeDocId('craft');
        const nextStatus = isAdmin ? 'approved' : 'pending';
        await createProductWithContact(productId, {
          producerUid: activeProducerId,
          artisanName: trimmedArtisan,
          contactPlatform,
          artisanWhatsapp: trimmedContact,
          wholesaleCostUsd: Math.max(0, Number(wholesaleCostUsd) || finalPrice),
          category,
          nameEn: finalNameEn,
          nameFa: finalNameFa,
          originEn: finalOriginEn,
          originFa: finalOriginFa,
          materialEn: finalMaterialEn,
          materialFa: finalMaterialFa,
          dimensionsEn: finalDimensions,
          dimensionsFa: finalDimensions,
          craftNoteEn: finalCraftNoteEn,
          craftNoteFa: finalCraftNoteFa,
          fullStoryEn: finalStoryEn,
          fullStoryFa: finalStoryFa,
          availabilityEn: ensureMinLength(availability || 'Ready for Dispatch', 2, 'Ready'),
          availabilityFa: ensureMinLength(availability || 'آماده ارسال', 2, 'آماده'),
          priceUsd: finalPrice,
          stockCount: Math.max(0, Number(stockCount) || 1),
          imageUrl: finalImage,
          galleryUrls,
          status: nextStatus,
        });

        if (!user) {
          const updatedLocal = saveGuestSubmission({
            id: productId,
            producerUid: activeProducerId,
            artisanName: trimmedArtisan,
            category,
            name: { en: finalNameEn, fa: finalNameFa },
            origin: { en: finalOriginEn, fa: finalOriginFa },
            material: { en: finalMaterialEn, fa: finalMaterialFa },
            dimensions: { en: finalDimensions, fa: finalDimensions },
            craftNote: { en: finalCraftNoteEn, fa: finalCraftNoteFa },
            fullStory: { en: finalStoryEn, fa: finalStoryFa },
            availability: {
              en: availability.trim() || 'Ready for Dispatch',
              fa: availability.trim() || 'آماده ارسال',
            },
            priceUsd: finalPrice,
            stockCount: Math.max(0, Number(stockCount) || 1),
            imageUrl: finalImage,
            ...(galleryUrls.length > 0 ? { galleryUrls } : {}),
            status: 'pending',
            createdAtMs: Date.now(),
          });
          setGuestSubmissions(updatedLocal);
        }
        // Auto-save producer profile so returning artisans don't have to retype
        saveProducerProfile({
          artisanName: trimmedArtisan,
          contactPlatform,
          artisanContactHandle: trimmedContact,
        });
        setPayoutArtisanName(trimmedArtisan);
        setPayoutPlatform(contactPlatform);
        setPayoutContactHandle(trimmedContact);
        // Preserve artisanName & contact handle so adding a 2nd/3rd craft sample on mobile is seamless
        resetForm(true);
        setShowOptionalDetails(false);
      }

      setSuccessMsg(copy.producerPortal.submittedSuccess);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save listing.');
    } finally {
      setSubmitting(false);
    }
  };

  const handlePayoutSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = (payoutArtisanName || artisanName || user?.displayName || '').trim();
    const trimmedLocation = payoutLocation.trim();
    const trimmedCraft = payoutCraftItem.trim();
    const trimmedContact = (payoutContactHandle || artisanContactHandle).trim();
    const trimmedMessage = payoutMessage.trim();

    if (
      trimmedName.length < 2 ||
      trimmedLocation.length < 2 ||
      trimmedCraft.length < 2 ||
      trimmedContact.length < 3 ||
      trimmedMessage.length < 5
    ) {
      setPayoutErrorMsg(copy.trust.payoutValidationError);
      return;
    }

    setSubmittingPayout(true);
    setPayoutErrorMsg('');
    setPayoutSuccessMsg('');

    try {
      const authorUid =
        user && user.emailVerified ? user.uid : getOrCreateSocialProducerId();
      const nextStatus = isAdmin ? 'approved' : 'pending';
      const confId = await createPayoutConfirmationWithContact({
        authorUid,
        artisanName: trimmedName,
        artisanLocation: trimmedLocation,
        craftItem: trimmedCraft,
        amountNote: payoutAmountNote.trim(),
        confirmationMessage: trimmedMessage,
        contactPlatform: payoutPlatform,
        artisanContact: trimmedContact,
        status: nextStatus,
      });

      if (!user) {
        const updated = saveGuestPayoutConfirmation({
          id: confId,
          authorUid,
          artisanName: trimmedName,
          artisanLocation: trimmedLocation,
          craftItem: trimmedCraft,
          amountNote: payoutAmountNote.trim(),
          confirmationMessage: trimmedMessage,
          status: nextStatus,
          createdAtMs: Date.now(),
        });
        setGuestPayouts(updated);
      }

      saveProducerProfile({
        artisanName: trimmedName,
        contactPlatform: payoutPlatform,
        artisanContactHandle: trimmedContact,
      });
      setArtisanName(trimmedName);
      setContactPlatform(payoutPlatform);
      setArtisanContactHandle(trimmedContact);

      setPayoutCraftItem('');
      setPayoutAmountNote('');
      setPayoutMessage('');
      setPayoutSuccessMsg(copy.trust.payoutSuccessMessage);
    } catch (err) {
      setPayoutErrorMsg(err instanceof Error ? err.message : 'Could not save confirmation.');
    } finally {
      setSubmittingPayout(false);
    }
  };

  const handleOpenClaimForm = (req: CustomRequest) => {
    setActiveClaimRequestId(req.id);
    setClaimArtisanName(artisanName || user?.displayName || '');
    setClaimPlatform(contactPlatform);
    setClaimContactHandle(artisanContactHandle);
    setClaimPriceUsd(String(req.budgetUsd));
    setClaimDays('21');
    setClaimNote('');
    setClaimErrorMsg('');
    setClaimSuccessMsg('');
  };

  const handleClaimSubmit = async (event: FormEvent, requestId: string) => {
    event.preventDefault();
    const numericPrice = Number(claimPriceUsd);
    const numericDays = Number(claimDays);

    if (
      claimArtisanName.trim().length < 2 ||
      claimContactHandle.trim().length < 3 ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0 ||
      !Number.isFinite(numericDays) ||
      numericDays < 1 ||
      claimNote.trim().length < 3
    ) {
      setClaimErrorMsg(copy.customRequests.offerValidationError);
      return;
    }

    setClaiming(true);
    setClaimErrorMsg('');
    setClaimSuccessMsg('');

    try {
      const producerId = user && user.emailVerified ? user.uid : getOrCreateSocialProducerId();
      await claimCustomRequestWithOffer(requestId, {
        producerUid: producerId,
        artisanName: claimArtisanName.trim(),
        contactPlatform: claimPlatform,
        artisanContact: claimContactHandle.trim(),
        quotedPriceUsd: numericPrice,
        estimatedDays: numericDays,
        note: claimNote.trim(),
      });

      setClaimedRequestIds(saveGuestOfferRequestId(requestId));
      setActiveClaimRequestId(null);
      setClaimSuccessMsg(copy.customRequests.offerSuccessMessage);
    } catch (err) {
      setClaimErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'ps'
            ? 'دا سفارش مخکې د بل تولیدوونکي لخوا بند شوی یا کومه ستونزه راغله.'
            : lang === 'fa'
              ? 'این سفارش پیش‌تر توسط تولیدکننده دیگری بسته شده یا خطایی رخ داد.'
              : 'Could not claim this order; it may have already been claimed by another artisan.'
      );
    } finally {
      setClaiming(false);
    }
  };

  const openRequestsCount = customRequests.filter((r) => r.status === 'open').length;

  return (
    <section className="bg-[#FAF7F2] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Header Block */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E6DFD2] pb-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#B58D45]">
              {copy.producerPortal.kicker}
            </p>
            <h1 className="font-display mt-1.5 text-2xl font-semibold text-[#102A54] sm:text-3xl">
              {copy.producerPortal.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              {copy.producerPortal.subtitle}
            </p>
          </div>

          {!user && (
            <div className="shrink-0 rounded-2xl border border-[#E6DFD2] bg-white px-4 py-3">
              <p className="text-[11px] text-[#57534E]">{copy.producerPortal.optionalGoogleNote}</p>
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="mt-1.5 text-xs font-semibold text-[#102A54] underline decoration-[#B58D45] underline-offset-4 hover:text-[#183B75]"
              >
                {copy.producerPortal.signInButton}
              </button>
            </div>
          )}
        </div>

        {/* 3 Clean Top Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('sample')}
            className={`inline-flex min-h-[48px] items-center gap-2 rounded-2xl border px-5 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === 'sample'
                ? 'border-[#102A54] bg-[#102A54] text-white shadow-sm'
                : 'border-[#E6DFD2] bg-white text-[#102A54] hover:border-[#B58D45]'
            }`}
          >
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.producerPortal.tabs.sample}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('customOrders')}
            className={`inline-flex min-h-[48px] items-center gap-2 rounded-2xl border px-5 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === 'customOrders'
                ? 'border-[#102A54] bg-[#102A54] text-white shadow-sm'
                : 'border-[#E6DFD2] bg-white text-[#102A54] hover:border-[#B58D45]'
            }`}
          >
            <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.producerPortal.tabs.customOrders}</span>
            {openRequestsCount > 0 && (
              <span
                className={`inline-flex min-w-[22px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold leading-[20px] tabular-nums ${
                  activeTab === 'customOrders'
                    ? 'bg-[#D9C398] text-[#102A54]'
                    : 'bg-[#B4533C] text-white'
                }`}
              >
                {openRequestsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('payouts')}
            className={`inline-flex min-h-[48px] items-center gap-2 rounded-2xl border px-5 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === 'payouts'
                ? 'border-[#102A54] bg-[#102A54] text-white shadow-sm'
                : 'border-[#E6DFD2] bg-white text-[#102A54] hover:border-[#B58D45]'
            }`}
          >
            <HandHeart className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.producerPortal.tabs.payouts}</span>
          </button>
        </div>

        {/* TAB 1: SIMPLE 3-STEP SAMPLE SUBMISSION */}
        {activeTab === 'sample' && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#E6DFD2] bg-white p-5 sm:p-8 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6DFD2] pb-4">
                <h2 className="font-display text-2xl font-semibold text-[#102A54]">
                  {editingId ? copy.producerPortal.editTitle : copy.producerPortal.formTitle}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => resetForm(false)}
                    className="text-xs font-medium text-[#57534E] underline"
                  >
                    {copy.producerPortal.cancelEditButton}
                  </button>
                )}
              </div>

              <HelpGuideButton
                label={copy.guides.producerSampleLabel}
                steps={copy.guides.producerSampleSteps}
                className="mt-4"
              />

              {errorMsg && (
                <div className="mt-4 rounded-xl border border-[#991B1B]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#B58D45]/50 bg-[#FAF7F2] px-4 py-3 text-xs font-medium text-[#102A54]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B58D45]" aria-hidden="true" />
                  <span>{successMsg}</span>
                </div>
              )}

              <div className="mt-6 space-y-5">
                {/* STEP 1: PHOTO & CATEGORY */}
                <div className="rounded-2xl border border-[#E6DFD2] bg-[#FAF7F2] p-4 sm:p-5">
                  <p className="text-sm font-bold text-[#102A54]">
                    {copy.producerPortal.step1Title}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <img
                      src={imageUrl}
                      alt="Preview"
                      className="h-24 w-24 shrink-0 rounded-xl border border-[#E6DFD2] bg-white object-cover"
                    />
                    <div className="min-w-[180px] flex-1 space-y-2.5">
                      <label className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#102A54] bg-white px-4 py-2.5 text-sm font-semibold text-[#102A54] transition-colors hover:bg-[#F4EFE6] sm:w-auto">
                        <Upload className="h-4 w-4 text-[#B58D45]" aria-hidden="true" />
                        <span>{copy.producerPortal.uploadPhotoButton}</span>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="sr-only"
                        />
                      </label>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        {galleryUrls.length < MAX_GALLERY_PHOTOS && (
                          <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#E6DFD2] bg-white px-3 py-1.5 text-xs font-medium text-[#102A54] transition-colors hover:border-[#B58D45]">
                            <ImagePlus className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                            <span>{copy.producerPortal.addGalleryPhotoButton}</span>
                            <input
                              ref={galleryInputRef}
                              type="file"
                              accept="image/*"
                              multiple
                              onChange={handleGalleryUpload}
                              className="sr-only"
                            />
                          </label>
                        )}
                        <span className="text-[11px] font-medium text-[#57534E] tabular-nums">
                          {galleryUrls.length} / {MAX_GALLERY_PHOTOS}
                        </span>
                      </div>
                    </div>
                  </div>

                  {galleryUrls.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {galleryUrls.map((url, idx) => (
                        <div
                          key={`${idx}-${url.slice(-12)}`}
                          className="relative h-16 w-16 overflow-hidden rounded-xl border border-[#E6DFD2] bg-white"
                        >
                          <img
                            src={url}
                            alt={`${copy.modal.photoThumbnailLabel} ${idx + 2}`}
                            className="h-full w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveGalleryPhoto(idx)}
                            aria-label={copy.producerPortal.removePhotoLabel}
                            className="absolute top-1 end-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#991B1B]"
                          >
                            <X className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4">
                    <label className="block text-xs font-semibold text-[#102A54]">
                      {copy.producerPortal.categoryLabel} *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => {
                        const nextCat = e.target.value as Exclude<CategoryId, 'all'>;
                        setCategory(nextCat);
                        if (Object.values(SAMPLE_PRESET_IMAGES).includes(imageUrl)) {
                          setImageUrl(SAMPLE_PRESET_IMAGES[nextCat]);
                        }
                      }}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                    >
                      {(['carpets', 'embroidery', 'jewelry', 'pottery'] as const).map((cat) => (
                        <option key={cat} value={cat}>
                          {copy.catalog.categories[cat]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* STEP 2: NAME & PRICE */}
                <div className="rounded-2xl border border-[#E6DFD2] bg-[#FAF7F2] p-4 sm:p-5">
                  <p className="text-sm font-bold text-[#102A54]">
                    {copy.producerPortal.step2Title}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#102A54]">
                        {copy.producerPortal.nameFaLabel} *
                      </label>
                      <input
                        type="text"
                        required
                        value={nameFa}
                        onChange={(e) => setNameFa(e.target.value)}
                        placeholder={
                          lang === 'ps'
                            ? 'لکه د هرات خامک شال'
                            : lang === 'fa'
                              ? 'مثلاً شال خامک هرات'
                              : 'e.g., Herat Silk Shawl'
                        }
                        className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#102A54]">
                        {copy.producerPortal.priceUsdLabel} *
                      </label>
                      <input
                        type="number"
                        min="1"
                        step="1"
                        required
                        value={priceUsd}
                        onChange={(e) => setPriceUsd(e.target.value)}
                        className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm tabular-nums focus:border-[#102A54] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* STEP 3: PRODUCER NAME & PRIVATE CONTACT */}
                <div className="rounded-2xl border border-[#E6DFD2] bg-[#FAF7F2] p-4 sm:p-5">
                  <p className="text-sm font-bold text-[#102A54]">
                    {copy.producerPortal.step3Title}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {CONTACT_PLATFORMS.map((platform) => {
                      const active = contactPlatform === platform;
                      return (
                        <button
                          key={platform}
                          type="button"
                          onClick={() => setContactPlatform(platform)}
                          className={`min-h-[42px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            active
                              ? 'border-[#102A54] bg-[#102A54] text-white'
                              : 'border-[#E6DFD2] bg-white text-[#102A54] hover:border-[#B58D45]'
                          }`}
                        >
                          {copy.producerPortal.contactPlatforms[platform]}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#102A54]">
                        {copy.producerPortal.artisanNameLabel} *
                      </label>
                      <input
                        type="text"
                        required
                        value={artisanName}
                        onChange={(e) => setArtisanName(e.target.value)}
                        placeholder={
                          isRtlLanguage(lang) ? 'کارگاه بانوان هرات' : 'Herat Women Atelier'
                        }
                        className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#102A54]">
                        {copy.producerPortal.artisanWhatsappLabel} *
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        required={!editingId}
                        value={artisanContactHandle}
                        onChange={(e) => setArtisanContactHandle(e.target.value)}
                        placeholder={copy.producerPortal.contactHandlePlaceholder[contactPlatform]}
                        className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                      />
                    </div>
                  </div>
                  <p className="mt-2.5 text-[11px] text-[#57534E]">
                    {copy.producerPortal.savedProfileHint}
                  </p>
                </div>

                {/* COLLAPSIBLE OPTIONAL DETAILS */}
                <div className="rounded-2xl border border-[#E6DFD2] bg-white">
                  <button
                    type="button"
                    aria-expanded={showOptionalDetails}
                    onClick={() => setShowOptionalDetails((prev) => !prev)}
                    className="flex min-h-[48px] w-full items-center justify-between gap-2 px-4 py-3 text-sm font-semibold text-[#102A54] transition-colors hover:bg-[#FAF7F2]"
                  >
                    <span>
                      {showOptionalDetails
                        ? copy.producerPortal.moreDetailsHide
                        : copy.producerPortal.moreDetailsShow}
                    </span>
                    {showOptionalDetails ? (
                      <ChevronUp className="h-4 w-4 text-[#B58D45]" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#B58D45]" aria-hidden="true" />
                    )}
                  </button>

                  {showOptionalDetails && (
                    <div className="space-y-4 border-t border-[#E6DFD2] p-4 sm:p-5">
                      <div>
                        <label className="block text-xs font-medium text-[#102A54]">
                          {copy.producerPortal.nameEnLabel}
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={nameEn}
                          onChange={(e) => setNameEn(e.target.value)}
                          placeholder="Herat Hand-Embroidered Silk Shawl"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-medium text-[#102A54]">
                            {copy.producerPortal.originFaLabel}
                          </label>
                          <input
                            type="text"
                            value={originFa}
                            onChange={(e) => setOriginFa(e.target.value)}
                            placeholder="هرات / بامیان / بدخشان"
                            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#102A54]">
                            {copy.producerPortal.originEnLabel}
                          </label>
                          <input
                            type="text"
                            dir="ltr"
                            value={originEn}
                            onChange={(e) => setOriginEn(e.target.value)}
                            placeholder="Herat Province"
                            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-medium text-[#102A54]">
                            {copy.producerPortal.materialFaLabel}
                          </label>
                          <input
                            type="text"
                            value={materialFa}
                            onChange={(e) => setMaterialFa(e.target.value)}
                            placeholder="پشم طبیعی، رنگ گیاهی"
                            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#102A54]">
                            {copy.producerPortal.materialEnLabel}
                          </label>
                          <input
                            type="text"
                            dir="ltr"
                            value={materialEn}
                            onChange={(e) => setMaterialEn(e.target.value)}
                            placeholder="Natural wool, madder-root dye"
                            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-medium text-[#102A54]">
                            {copy.producerPortal.dimensionsLabel}
                          </label>
                          <input
                            type="text"
                            value={dimensions}
                            onChange={(e) => setDimensions(e.target.value)}
                            placeholder={
                              isRtlLanguage(lang) ? '۱۸۰ × ۱۲۰ سانتی‌متر' : '180 × 120 cm'
                            }
                            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#102A54]">
                            {copy.producerPortal.stockCountLabel}
                          </label>
                          <input
                            type="number"
                            min="1"
                            step="1"
                            value={stockCount}
                            onChange={(e) => setStockCount(e.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm tabular-nums focus:border-[#102A54] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-medium text-[#102A54]">
                            {copy.producerPortal.wholesaleCostLabel}
                          </label>
                          <input
                            type="number"
                            min="0"
                            step="1"
                            value={wholesaleCostUsd}
                            onChange={(e) => setWholesaleCostUsd(e.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm tabular-nums focus:border-[#102A54] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#102A54]">
                            {copy.producerPortal.availabilityLabel}
                          </label>
                          <input
                            type="text"
                            value={availability}
                            onChange={(e) => setAvailability(e.target.value)}
                            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-medium text-[#102A54]">
                            {copy.producerPortal.craftNoteFaLabel}
                          </label>
                          <textarea
                            rows={2}
                            value={craftNoteFa}
                            onChange={(e) => setCraftNoteFa(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#102A54]">
                            {copy.producerPortal.craftNoteEnLabel}
                          </label>
                          <textarea
                            rows={2}
                            dir="ltr"
                            value={craftNoteEn}
                            onChange={(e) => setCraftNoteEn(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-medium text-[#102A54]">
                            {copy.producerPortal.fullStoryFaLabel}
                          </label>
                          <textarea
                            rows={2}
                            value={fullStoryFa}
                            onChange={(e) => setFullStoryFa(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#102A54]">
                            {copy.producerPortal.fullStoryEnLabel}
                          </label>
                          <textarea
                            rows={2}
                            dir="ltr"
                            value={fullStoryEn}
                            onChange={(e) => setFullStoryEn(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#102A54]">
                          {copy.producerPortal.imageUrlPlaceholder}
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={imageUrl.startsWith('data:') ? '' : imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                          placeholder={copy.producerPortal.imageUrlPlaceholder}
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-xs focus:border-[#102A54] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#102A54] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#183B75] disabled:opacity-60"
                >
                  <Plus className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
                  <span>
                    {submitting
                      ? copy.producerPortal.submitting
                      : editingId
                        ? copy.producerPortal.updateButton
                        : copy.producerPortal.submitButton}
                  </span>
                </button>
              </div>
            </form>

            {/* Producer's Submitted Listings Column */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E6DFD2] bg-white p-5 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#102A54]">
                  {copy.producerPortal.myListingsTitle}
                </h2>

                {displayedListings.length === 0 ? (
                  <p className="mt-4 text-sm text-[#57534E]">
                    {copy.producerPortal.noListingsYet}
                  </p>
                ) : (
                  <ul className="mt-6 divide-y divide-[#E6DFD2]">
                    {displayedListings.map((product) => {
                      const status = product.status ?? 'pending';
                      const canEditOrDelete = Boolean(user && (isAdmin || status !== 'approved'));
                      return (
                        <li key={product.id} className="py-4 first:pt-0 last:pb-0">
                          <div className="flex gap-3.5">
                            <img
                              src={product.imageUrl}
                              alt={getLocalizedText(product.name, lang)}
                              className="h-20 w-20 shrink-0 rounded-xl border border-[#E6DFD2] bg-[#F4EFE6] object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <span
                                className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                  status === 'pending'
                                    ? 'bg-[#B4533C]/10 text-[#B4533C]'
                                    : status === 'approved'
                                      ? 'bg-[#102A54]/10 text-[#102A54]'
                                      : 'bg-[#991B1B]/10 text-[#991B1B]'
                                }`}
                              >
                                {copy.producerPortal.statusLabels[status]}
                              </span>
                              <h3 className="mt-1 text-sm font-semibold text-[#102A54]">
                                {getLocalizedText(product.name, lang)}
                              </h3>
                              <p className="mt-0.5 text-xs text-[#57534E] tabular-nums">
                                ${product.priceUsd} {copy.catalog.usdSuffix}
                              </p>

                              {canEditOrDelete && (
                                <div className="mt-2.5 flex items-center gap-4 text-xs font-medium">
                                  <button
                                    type="button"
                                    onClick={() => void handleEditStart(product)}
                                    className="inline-flex items-center gap-1 text-[#102A54] hover:underline"
                                  >
                                    <Pencil className="h-3 w-3" aria-hidden="true" />
                                    <span>{copy.producerPortal.editAction}</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => void deleteProductListing(product.id, isAdmin)}
                                    className="inline-flex items-center gap-1 text-[#991B1B] hover:underline"
                                  >
                                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                                    <span>{copy.producerPortal.deleteAction}</span>
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CUSTOM ORDERS BOARD */}
        {activeTab === 'customOrders' && (
          <div className="mt-6 rounded-2xl border border-[#E6DFD2] bg-white p-5 sm:p-8">
            <div className="border-b border-[#E6DFD2] pb-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B58D45]">
                <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.customRequests.producerBoardKicker}</span>
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-semibold text-[#102A54]">
                {copy.customRequests.producerBoardTitle}
              </h2>
              {copy.customRequests.producerBoardSubtitle && (
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#57534E]">
                  {copy.customRequests.producerBoardSubtitle}
                </p>
              )}
            </div>

            {claimSuccessMsg && (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#B58D45]/50 bg-[#FAF7F2] px-4 py-3 text-xs font-medium text-[#102A54]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B58D45]" aria-hidden="true" />
                <span>{claimSuccessMsg}</span>
              </div>
            )}

            {customRequests.length === 0 ? (
              <p className="mt-6 text-sm text-[#57534E]">
                {copy.customRequests.producerBoardEmpty}
              </p>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {customRequests.map((req) => {
                  const isOpen = req.status === 'open';
                  const isClaimingThis = activeClaimRequestId === req.id;
                  const claimedLocally = claimedRequestIds.includes(req.id);

                  return (
                    <div
                      key={req.id}
                      className={`rounded-2xl border p-5 ${
                        isOpen
                          ? 'border-[#E6DFD2] bg-[#FAF7F2]'
                          : 'border-[#E6DFD2] bg-white opacity-85'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#B58D45]">
                          {copy.catalog.categories[req.category]}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            isOpen
                              ? 'border-[#B58D45] bg-white text-[#102A54]'
                              : 'border-[#102A54] bg-[#102A54] text-white'
                          }`}
                        >
                          {!isOpen && <Lock className="h-3 w-3" aria-hidden="true" />}
                          <span>{copy.customRequests.requestStatuses[req.status]}</span>
                        </span>
                      </div>

                      <h3 className="mt-2 text-lg font-semibold text-[#102A54]">{req.title}</h3>

                      <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 rounded-xl border border-[#E6DFD2] bg-white p-3.5 text-xs text-[#57534E]">
                        <div>
                          {copy.customRequests.dimensionsPrefix}{' '}
                          <strong className="font-semibold text-[#171717]">{req.dimensions}</strong>
                        </div>
                        <div>
                          {copy.customRequests.sizePrefix}{' '}
                          <strong className="font-semibold text-[#171717]">{req.size}</strong>
                        </div>
                        <div>
                          {copy.customRequests.colorPrefix}{' '}
                          <strong className="font-semibold text-[#171717]">{req.color}</strong>
                        </div>
                        <div>
                          {copy.customRequests.budgetPrefix}{' '}
                          <strong className="font-semibold text-[#102A54] tabular-nums">
                            ${req.budgetUsd} USD
                          </strong>
                        </div>
                        <div>
                          {copy.customRequests.targetDatePrefix}{' '}
                          <strong dir="ltr" className="font-semibold text-[#171717] tabular-nums">
                            {req.targetDate}
                          </strong>
                        </div>
                        <div>
                          {copy.customRequests.destinationPrefix}{' '}
                          <span className="text-[#171717]">{req.destinationCountry}</span>
                        </div>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[#57534E]">
                        {req.specifications}
                      </p>

                      {req.referenceImageUrl && (
                        <img
                          src={req.referenceImageUrl}
                          alt={req.title}
                          className="mt-3 h-28 w-36 rounded-xl border border-[#E6DFD2] object-cover"
                        />
                      )}

                      {!isOpen ? (
                        <div className="mt-4 border-t border-[#E6DFD2] pt-3 text-xs font-semibold text-[#102A54]">
                          {claimedLocally ? `${copy.customRequests.offerSentBadge} · ` : ''}
                          {copy.customRequests.assignedToPrefix}{' '}
                          {req.assignedArtisanName || 'Soozan Artisan'}
                        </div>
                      ) : isClaimingThis ? (
                        <form
                          onSubmit={(e) => void handleClaimSubmit(e, req.id)}
                          className="mt-4 space-y-3 rounded-xl border border-[#E6DFD2] bg-white p-4"
                        >
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-semibold text-[#102A54]">
                              {copy.customRequests.offerFormTitle}
                            </h4>
                            <button
                              type="button"
                              onClick={() => setActiveClaimRequestId(null)}
                              className="text-xs text-[#57534E] underline"
                            >
                              {copy.customRequests.cancelOfferButton}
                            </button>
                          </div>

                          {claimErrorMsg && (
                            <div className="rounded-xl border border-[#991B1B]/30 bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
                              {claimErrorMsg}
                            </div>
                          )}

                          <div className="flex flex-wrap gap-1.5">
                            {CONTACT_PLATFORMS.map((platform) => {
                              const active = claimPlatform === platform;
                              return (
                                <button
                                  key={platform}
                                  type="button"
                                  onClick={() => setClaimPlatform(platform)}
                                  className={`min-h-[38px] rounded-xl border px-2.5 py-1 text-[11px] font-medium ${
                                    active
                                      ? 'border-[#102A54] bg-[#102A54] text-white'
                                      : 'border-[#E6DFD2] bg-[#FAF7F2] text-[#102A54]'
                                  }`}
                                >
                                  {copy.producerPortal.contactPlatforms[platform]}
                                </button>
                              );
                            })}
                          </div>

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <input
                              type="text"
                              required
                              value={claimArtisanName}
                              onChange={(e) => setClaimArtisanName(e.target.value)}
                              placeholder={copy.producerPortal.artisanNameLabel}
                              className="min-h-[44px] rounded-xl border border-[#E6DFD2] px-3 py-2 text-xs"
                            />
                            <input
                              type="text"
                              dir="ltr"
                              required
                              value={claimContactHandle}
                              onChange={(e) => setClaimContactHandle(e.target.value)}
                              placeholder={
                                copy.producerPortal.contactHandlePlaceholder[claimPlatform]
                              }
                              className="min-h-[44px] rounded-xl border border-[#E6DFD2] px-3 py-2 text-xs"
                            />
                          </div>

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                              <label className="block text-[11px] text-[#57534E]">
                                {copy.customRequests.quotedPriceLabel}
                              </label>
                              <input
                                type="number"
                                min="1"
                                required
                                value={claimPriceUsd}
                                onChange={(e) => setClaimPriceUsd(e.target.value)}
                                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#E6DFD2] px-3 py-2 text-xs tabular-nums"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] text-[#57534E]">
                                {copy.customRequests.estimatedDaysLabel}
                              </label>
                              <input
                                type="number"
                                min="1"
                                required
                                value={claimDays}
                                onChange={(e) => setClaimDays(e.target.value)}
                                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#E6DFD2] px-3 py-2 text-xs tabular-nums"
                              />
                            </div>
                          </div>

                          <textarea
                            rows={2}
                            required
                            value={claimNote}
                            onChange={(e) => setClaimNote(e.target.value)}
                            placeholder={copy.customRequests.offerNotePlaceholder}
                            className="w-full rounded-xl border border-[#E6DFD2] px-3 py-2 text-xs"
                          />

                          <button
                            type="submit"
                            disabled={claiming}
                            className="min-h-[46px] w-full rounded-xl bg-[#102A54] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#183B75] disabled:opacity-60"
                          >
                            {claiming
                              ? copy.customRequests.submittingOffer
                              : copy.customRequests.submitOfferButton}
                          </button>
                        </form>
                      ) : (
                        <div className="mt-4">
                          <button
                            type="button"
                            onClick={() => handleOpenClaimForm(req)}
                            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#102A54] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#183B75]"
                          >
                            <Plus className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
                            <span>{copy.customRequests.offerButton}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PAYOUT CONFIRMATION */}
        {activeTab === 'payouts' && (
          <div
            id="artisan-payout-confirmations"
            className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <form
              id="payout-confirmation"
              onSubmit={handlePayoutSubmit}
              className="rounded-2xl border border-[#E6DFD2] bg-white p-5 sm:p-8 lg:col-span-7"
            >
              <div className="border-b border-[#E6DFD2] pb-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B58D45]">
                  <HandHeart className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.trust.producerPayoutKicker}</span>
                </p>
                <h2 className="font-display mt-1.5 text-2xl font-semibold text-[#102A54]">
                  {copy.trust.producerPayoutTitle}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                  {copy.trust.producerPayoutSubtitle}
                </p>
              </div>

              <HelpGuideButton
                label={copy.guides.producerPayoutLabel}
                steps={copy.guides.producerPayoutSteps}
                className="mt-4"
              />

              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#102A54]">
                      {copy.trust.artisanNameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={payoutArtisanName || artisanName}
                      onChange={(e) => setPayoutArtisanName(e.target.value)}
                      placeholder={
                        lang === 'ps'
                          ? 'فاطمه حسینی / د هرات کارځای'
                          : lang === 'fa'
                            ? 'فاطمه حسینی / کارگاه هرات'
                            : 'Fatima / Herat Atelier'
                      }
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#102A54]">
                      {copy.trust.artisanLocationLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={payoutLocation}
                      onChange={(e) => setPayoutLocation(e.target.value)}
                      placeholder={copy.trust.artisanLocationPlaceholder}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#102A54]">
                      {copy.trust.craftItemLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={payoutCraftItem}
                      onChange={(e) => setPayoutCraftItem(e.target.value)}
                      placeholder={copy.trust.craftItemPlaceholder}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#102A54]">
                      {copy.trust.amountNoteLabel}
                    </label>
                    <input
                      type="text"
                      value={payoutAmountNote}
                      onChange={(e) => setPayoutAmountNote(e.target.value)}
                      placeholder={copy.trust.amountNotePlaceholder}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E6DFD2] bg-[#FAF7F2] p-4">
                  <p className="text-xs font-semibold text-[#102A54]">
                    {copy.producerPortal.contactPlatformLabel} *
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {CONTACT_PLATFORMS.map((platform) => {
                      const active = payoutPlatform === platform;
                      return (
                        <button
                          key={platform}
                          type="button"
                          onClick={() => setPayoutPlatform(platform)}
                          className={`min-h-[40px] rounded-xl border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                            active
                              ? 'border-[#102A54] bg-[#102A54] text-white'
                              : 'border-[#E6DFD2] bg-white text-[#102A54] hover:border-[#B58D45]'
                          }`}
                        >
                          {copy.producerPortal.contactPlatforms[platform]}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3">
                    <label className="block text-xs font-semibold text-[#102A54]">
                      {copy.trust.artisanContactLabel} *
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      required
                      value={payoutContactHandle || artisanContactHandle}
                      onChange={(e) => setPayoutContactHandle(e.target.value)}
                      placeholder={copy.producerPortal.contactHandlePlaceholder[payoutPlatform]}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#102A54]">
                    {copy.trust.confirmationMessageLabel} *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={payoutMessage}
                    onChange={(e) => setPayoutMessage(e.target.value)}
                    placeholder={copy.trust.confirmationMessagePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                  />
                </div>

                {payoutErrorMsg && (
                  <div className="rounded-xl border border-[#991B1B]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]">
                    {payoutErrorMsg}
                  </div>
                )}

                {payoutSuccessMsg && (
                  <div className="flex items-center gap-2 rounded-xl border border-[#B58D45]/50 bg-[#FAF7F2] px-4 py-3 text-xs font-medium text-[#102A54]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B58D45]" aria-hidden="true" />
                    <span>{payoutSuccessMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submittingPayout}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#102A54] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#183B75] disabled:opacity-60"
                >
                  <HandHeart className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
                  <span>
                    {submittingPayout ? copy.trust.submittingPayout : copy.trust.submitPayoutButton}
                  </span>
                </button>
              </div>
            </form>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E6DFD2] bg-white p-5 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#102A54]">
                  {copy.trust.myPayoutConfirmationsTitle}
                </h2>
                {displayedPayoutConfirmations.length === 0 ? (
                  <p className="mt-4 text-sm text-[#57534E]">{copy.trust.noPayoutsYet}</p>
                ) : (
                  <ul className="mt-5 divide-y divide-[#E6DFD2]">
                    {displayedPayoutConfirmations.map((item) => (
                      <li key={item.id} className="py-4 first:pt-0 last:pb-0">
                        <p className="text-xs font-semibold text-[#B58D45]">
                          {copy.trust.statusLabels[item.status]}
                        </p>
                        <h3 className="mt-1 text-sm font-semibold text-[#102A54]">
                          {item.artisanName} · {item.artisanLocation}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-[#57534E]">
                          {item.craftItem}
                          {item.amountNote ? ` · ${item.amountNote}` : ''}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#171717]">
                          “{item.confirmationMessage}”
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
