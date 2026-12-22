import { FormEvent, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import { CheckCircle2, HandHeart, MapPin, MessageSquareQuote, ShieldCheck, Star } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import {
  createCustomerReview,
  getOrCreateSocialProducerId,
  loadGuestReviews,
  saveGuestReview,
} from '../lib/firestoreStore';
import { CustomerReview, Language, PayoutConfirmation } from '../types/store';

interface CommunityTrustSectionProps {
  lang: Language;
  copy: StoreCopy;
  user: User | null;
  isAdmin: boolean;
  approvedReviews: CustomerReview[];
  approvedPayoutConfirmations: PayoutConfirmation[];
  onOpenArtisanConfirm: () => void;
  mode?: 'both' | 'reviews' | 'payouts';
}

export function CommunityTrustSection({
  lang,
  copy,
  user,
  isAdmin,
  approvedReviews,
  approvedPayoutConfirmations,
  onOpenArtisanConfirm,
  mode = 'both',
}: CommunityTrustSectionProps) {
  const [guestReviews, setGuestReviews] = useState<CustomerReview[]>(() => loadGuestReviews());
  const [reviewerName, setReviewerName] = useState(user?.displayName ?? '');
  const [reviewerCountry, setReviewerCountry] = useState('');
  const [purchasedCraft, setPurchasedCraft] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const displayedReviews = useMemo(() => {
    const approvedIds = new Set(approvedReviews.map((r) => r.id));
    const pendingMine = guestReviews.filter((r) => !approvedIds.has(r.id));
    return [...approvedReviews, ...pendingMine].sort((a, b) => b.createdAtMs - a.createdAtMs);
  }, [approvedReviews, guestReviews]);

  const averageRating = useMemo(() => {
    if (approvedReviews.length === 0) return '5.0';
    const sum = approvedReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / approvedReviews.length).toFixed(1);
  }, [approvedReviews]);

  const handleReviewSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = (reviewerName || user?.displayName || '').trim();
    const trimmedCountry = reviewerCountry.trim();
    const trimmedComment = comment.trim();

    if (trimmedName.length < 2 || trimmedCountry.length < 2 || trimmedComment.length < 5) {
      setErrorMsg(copy.trust.reviewValidationError);
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const authorUid =
        user && user.emailVerified ? user.uid : getOrCreateSocialProducerId();
      const nextStatus = isAdmin ? 'approved' : 'pending';
      const reviewId = await createCustomerReview({
        authorUid,
        reviewerName: trimmedName,
        reviewerCountry: trimmedCountry,
        purchasedCraft: purchasedCraft.trim(),
        rating,
        comment: trimmedComment,
        status: nextStatus,
      });

      if (!isAdmin) {
        const updated = saveGuestReview({
          id: reviewId,
          authorUid,
          reviewerName: trimmedName,
          reviewerCountry: trimmedCountry,
          purchasedCraft: purchasedCraft.trim(),
          rating,
          comment: trimmedComment,
          status: 'pending',
          createdAtMs: Date.now(),
        });
        setGuestReviews(updated);
      }

      setComment('');
      setPurchasedCraft('');
      setRating(5);
      setSuccessMsg(copy.trust.reviewSuccessMessage);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not save review.');
    } finally {
      setSubmitting(false);
    }
  };

  const showPayouts = mode === 'both' || mode === 'payouts';
  const showReviews = mode === 'both' || mode === 'reviews';

  return (
    <section
      id={mode === 'payouts' ? 'artisan-payout-confirmations' : 'community-trust'}
      className={`border-t border-[#E6DFD2] py-14 sm:py-20 ${
        mode === 'payouts' ? 'bg-[#FAF7F2]' : 'bg-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part 1: Direct Artisan Payout Confirmations */}
        {showPayouts && (
        <div className="rounded-2xl border border-[#E6DFD2] bg-white p-5 sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E6DFD2] pb-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B58D45]">
                <HandHeart className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.trust.payoutKicker}</span>
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#102A54]">
                {copy.trust.payoutTitle}
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#57534E]">
                {copy.trust.payoutSubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenArtisanConfirm}
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 border border-[#102A54] bg-white px-4 py-2 text-xs font-semibold text-[#102A54] transition-colors hover:bg-[#102A54] hover:text-white whitespace-nowrap"
            >
              <HandHeart className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
              <span>{copy.trust.postPayoutCta}</span>
            </button>
          </div>

          <div className="mt-6 border-s-4 border-[#B58D45] bg-white px-4 py-3 text-xs font-medium leading-relaxed text-[#102A54]">
            {copy.trust.payoutMissionBanner}
          </div>

          {approvedPayoutConfirmations.length === 0 ? (
            <p className="mt-6 text-sm text-[#57534E]">{copy.trust.noPayoutsYet}</p>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {approvedPayoutConfirmations.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between border border-[#E6DFD2] bg-white p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#102A54]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                        <span>{copy.trust.verifiedBadge}</span>
                      </span>
                      {item.amountNote && (
                        <span className="text-[11px] font-medium text-[#B58D45]">
                          {item.amountNote}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#171717]">
                      “{item.confirmationMessage}”
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#E6DFD2] pt-3">
                    <p className="text-sm font-semibold text-[#102A54]">{item.artisanName}</p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#B58D45]" aria-hidden="true" />
                        <span>{item.artisanLocation}</span>
                      </span>
                      <span>·</span>
                      <span>{item.craftItem}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
        )}

        {/* Part 2: Customer Reviews & Ratings */}
        {showReviews && (
        <div>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E6DFD2] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B58D45]">
                <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.trust.reviewsKicker}</span>
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#102A54]">
                {copy.trust.reviewsTitle}
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#57534E]">
                {copy.trust.reviewsSubtitle}
              </p>
            </div>

            <div className="flex items-center gap-6 border border-[#E6DFD2] bg-[#FAF7F2] px-5 py-3">
              <div>
                <p className="text-[11px] text-[#57534E]">{copy.trust.averageRatingLabel}</p>
                <p className="font-display flex items-center gap-1 text-2xl font-semibold text-[#102A54] tabular-nums">
                  <span>{averageRating}</span>
                  <Star className="h-4 w-4 fill-[#B58D45] text-[#B58D45]" aria-hidden="true" />
                </p>
              </div>
              <div className="h-8 w-px bg-[#E6DFD2]" />
              <div>
                <p className="text-[11px] text-[#57534E]">{copy.trust.reviewsCountLabel}</p>
                <p className="font-display text-2xl font-semibold text-[#102A54] tabular-nums">
                  {approvedReviews.length}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Write a Review Form */}
            <form
              onSubmit={handleReviewSubmit}
              className="border border-[#E6DFD2] bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-5"
            >
              <h3 className="font-display border-b border-[#E6DFD2] pb-4 text-2xl font-semibold text-[#102A54]">
                {copy.trust.writeReviewTitle}
              </h3>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#102A54]">
                    {copy.trust.reviewerNameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder={copy.trust.reviewerNamePlaceholder}
                    className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#102A54]">
                    {copy.trust.reviewerCountryLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewerCountry}
                    onChange={(e) => setReviewerCountry(e.target.value)}
                    placeholder={copy.trust.reviewerCountryPlaceholder}
                    className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#102A54]">
                    {copy.trust.purchasedCraftLabel}
                  </label>
                  <input
                    type="text"
                    value={purchasedCraft}
                    onChange={(e) => setPurchasedCraft(e.target.value)}
                    placeholder={copy.trust.purchasedCraftPlaceholder}
                    className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#102A54]">
                    {copy.trust.ratingLabel} *
                  </span>
                  <div className="mt-2 flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        aria-label={`${value} ${
                          lang === 'ps' ? 'ستوري' : lang === 'fa' ? 'ستاره' : 'stars'
                        }`}
                        className="p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            value <= rating
                              ? 'fill-[#B58D45] text-[#B58D45]'
                              : 'text-[#D6CFC2]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#102A54]">
                    {copy.trust.commentLabel} *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={copy.trust.commentPlaceholder}
                    className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <div className="border border-[#991B1B]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]">
                    {errorMsg}
                  </div>
                )}

                {successMsg && (
                  <div className="flex items-center gap-2 border border-[#B58D45]/50 bg-white px-4 py-3 text-xs font-medium text-[#102A54]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B58D45]" aria-hidden="true" />
                    <span>{successMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] w-full items-center justify-center bg-[#102A54] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#183B75] disabled:opacity-60"
                >
                  {submitting ? copy.trust.submittingReview : copy.trust.submitReviewButton}
                </button>
              </div>
            </form>

            {/* Reviews List */}
            <div className="lg:col-span-7">
              {displayedReviews.length === 0 ? (
                <div className="border border-[#E6DFD2] bg-white p-8 text-sm text-[#57534E]">
                  {copy.trust.noReviewsYet}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {displayedReviews.map((rev) => (
                    <article
                      key={rev.id}
                      className="flex flex-col justify-between border border-[#E6DFD2] bg-white p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <Star
                                key={idx}
                                className={`h-3.5 w-3.5 ${
                                  idx < rev.rating
                                    ? 'fill-[#B58D45] text-[#B58D45]'
                                    : 'text-[#E6DFD2]'
                                }`}
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          {rev.status === 'pending' && (
                            <span className="text-[11px] font-semibold text-[#B58D45]">
                              {copy.trust.statusLabels.pending}
                            </span>
                          )}
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[#171717]">
                          {rev.comment}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-[#E6DFD2] pt-3">
                        <p className="text-sm font-semibold text-[#102A54]">{rev.reviewerName}</p>
                        <p className="mt-0.5 text-xs text-[#57534E]">
                          {rev.reviewerCountry}
                          {rev.purchasedCraft ? ` · ${rev.purchasedCraft}` : ''}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
