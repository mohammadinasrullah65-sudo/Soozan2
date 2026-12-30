import { ChangeEvent, FormEvent, useState } from 'react';
import { User } from 'firebase/auth';
import { CheckCircle2, Lock, Palette, Plus, Upload, X } from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { HelpGuideButton } from './HelpGuideButton';
import {
  compressImageFile,
  createCustomRequestWithContact,
  getOrCreateSocialProducerId,
} from '../lib/firestoreStore';
import { CategoryId, CustomRequest, Language } from '../types/store';

interface CustomRequestSectionProps {
  lang: Language;
  copy: StoreCopy;
  user: User | null;
  customRequests: CustomRequest[];
}

function getDefaultTargetDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date.toISOString().split('T')[0];
}

export function CustomRequestSection({
  lang,
  copy,
  user,
  customRequests,
}: CustomRequestSectionProps) {
  const [category, setCategory] = useState<Exclude<CategoryId, 'all'>>('carpets');
  const [title, setTitle] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [targetDate, setTargetDate] = useState(() => getDefaultTargetDate());
  const [specifications, setSpecifications] = useState('');
  const [budgetUsd, setBudgetUsd] = useState('350');
  const [destinationCountry, setDestinationCountry] = useState(copy.checkout.countries[0]);
  const [referenceImageUrl, setReferenceImageUrl] = useState('');
  const [buyerName, setBuyerName] = useState(user?.displayName ?? '');
  const [buyerWhatsapp, setBuyerWhatsapp] = useState('');
  const [buyerEmail, setBuyerEmail] = useState(user?.email ?? '');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handlePhotoUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      setErrorMsg('');
      const compressed = await compressImageFile(file, 850, 0.76);
      if (compressed.length > 340000) {
        const smaller = await compressImageFile(file, 680, 0.62);
        setReferenceImageUrl(smaller);
      } else {
        setReferenceImageUrl(compressed);
      }
    } catch {
      setErrorMsg(
        lang === 'ps'
          ? 'د انځور په پروسس کې ستونزه راغله. مهرباني وکړئ بل انځور غوره کړئ.'
          : lang === 'fa'
            ? 'خطا در پردازش تصویر نمونه. لطفاً عکس دیگری انتخاب کنید.'
            : 'Could not process reference photo. Please choose another image.'
      );
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const numericBudget = Number(budgetUsd);
    const trimmedTitle = title.trim();
    const trimmedDimensions = dimensions.trim();
    const trimmedSize = size.trim();
    const trimmedColor = color.trim();
    const trimmedTargetDate = targetDate.trim();
    const trimmedSpecs = specifications.trim();
    const trimmedName = (buyerName || user?.displayName || '').trim();
    const trimmedWhatsapp = buyerWhatsapp.trim();
    const trimmedEmail = (buyerEmail || user?.email || '').trim();

    if (
      trimmedTitle.length < 3 ||
      trimmedDimensions.length < 1 ||
      trimmedSize.length < 1 ||
      trimmedColor.length < 1 ||
      trimmedTargetDate.length < 2 ||
      trimmedSpecs.length < 5 ||
      !Number.isFinite(numericBudget) ||
      numericBudget <= 0 ||
      trimmedName.length < 2 ||
      trimmedWhatsapp.length < 5
    ) {
      setErrorMsg(copy.customRequests.validationError);
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const buyerUid = user && user.emailVerified ? user.uid : getOrCreateSocialProducerId();
      await createCustomRequestWithContact({
        buyerUid,
        category,
        title: trimmedTitle,
        dimensions: trimmedDimensions,
        size: trimmedSize,
        color: trimmedColor,
        targetDate: trimmedTargetDate,
        specifications: trimmedSpecs,
        budgetUsd: numericBudget,
        destinationCountry: destinationCountry.trim() || 'International',
        referenceImageUrl,
        buyerName: trimmedName,
        buyerWhatsapp: trimmedWhatsapp,
        buyerEmail: trimmedEmail,
      });

      setTitle('');
      setDimensions('');
      setSize('');
      setColor('');
      setTargetDate(getDefaultTargetDate());
      setSpecifications('');
      setBudgetUsd('350');
      setReferenceImageUrl('');
      setSuccessMsg(copy.customRequests.successMessage);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to post custom request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="custom-order"
      className="border-t border-[#E6DFD2] bg-[#FAF7F2] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl border-b border-[#E6DFD2] pb-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B58D45]">
            <Palette className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.customRequests.buyerKicker}</span>
          </p>
          <h2 className="font-display mt-2 text-[clamp(1.85rem,3vw,2.65rem)] font-semibold text-[#102A54]">
            {copy.customRequests.buyerTitle}
          </h2>
          {copy.customRequests.buyerSubtitle && (
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#57534E]">
              {copy.customRequests.buyerSubtitle}
            </p>
          )}
          <HelpGuideButton
            label={copy.guides.customOrderLabel}
            steps={copy.guides.customOrderSteps}
            className="mt-4"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Custom Request Submission Form */}
          <form
            onSubmit={handleSubmit}
            className="border border-[#E6DFD2] bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display border-b border-[#E6DFD2] pb-4 text-2xl font-semibold text-[#102A54]">
              {copy.customRequests.formTitle}
            </h3>

            {errorMsg && (
              <div className="mt-4 border border-[#991B1B]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="mt-4 flex items-center gap-2 border border-[#B58D45]/50 bg-[#FAF7F2] px-4 py-3 text-xs font-medium text-[#102A54]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B58D45]" aria-hidden="true" />
                <span>{successMsg}</span>
              </div>
            )}

            <div className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#102A54]">
                    {copy.customRequests.categoryLabel} *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Exclude<CategoryId, 'all'>)}
                    className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                  >
                    {(['carpets', 'embroidery', 'jewelry', 'pottery'] as const).map((cat) => (
                      <option key={cat} value={cat}>
                        {copy.catalog.categories[cat]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#102A54]">
                    {copy.customRequests.budgetLabel} *
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    required
                    value={budgetUsd}
                    onChange={(e) => setBudgetUsd(e.target.value)}
                    className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm tabular-nums focus:border-[#102A54] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#102A54]">
                  {copy.customRequests.titleLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={copy.customRequests.titlePlaceholder}
                  className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                />
              </div>

              {/* Dimensions, Size, Color */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-[#102A54]">
                    {copy.customRequests.dimensionsLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder={copy.customRequests.dimensionsPlaceholder}
                    className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#102A54]">
                    {copy.customRequests.sizeLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    placeholder={copy.customRequests.sizePlaceholder}
                    className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#102A54]">
                    {copy.customRequests.colorLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    placeholder={copy.customRequests.colorPlaceholder}
                    className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#102A54]">
                    {copy.customRequests.targetDateLabel} *
                  </label>
                  <input
                    type="date"
                    dir="ltr"
                    required
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm tabular-nums focus:border-[#102A54] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#102A54]">
                    {copy.customRequests.countryLabel} *
                  </label>
                  <select
                    value={destinationCountry}
                    onChange={(e) => setDestinationCountry(e.target.value)}
                    className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                  >
                    {copy.checkout.countries.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#102A54]">
                  {copy.customRequests.specsLabel} *
                </label>
                <textarea
                  rows={3}
                  required
                  value={specifications}
                  onChange={(e) => setSpecifications(e.target.value)}
                  placeholder={copy.customRequests.specsPlaceholder}
                  className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3.5 py-2.5 text-sm focus:border-[#102A54] focus:outline-none"
                />
              </div>

              {/* Optional Reference Image */}
              <div className="border border-[#E6DFD2] bg-[#FAF7F2] p-4">
                <label className="block text-xs font-medium text-[#102A54]">
                  {copy.customRequests.referencePhotoLabel}
                </label>
                <div className="mt-2.5 flex flex-wrap items-center gap-4">
                  <label className="inline-flex cursor-pointer items-center gap-2 border border-[#102A54] bg-white px-4 py-2 text-xs font-medium text-[#102A54] hover:bg-[#F4EFE6]">
                    <Upload className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                    <span>{copy.customRequests.uploadPhotoButton}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </label>

                  {referenceImageUrl && (
                    <div className="flex items-center gap-2">
                      <img
                        src={referenceImageUrl}
                        alt="Reference"
                        className="h-14 w-16 border border-[#E6DFD2] object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setReferenceImageUrl('')}
                        aria-label="Remove photo"
                        className="border border-[#E6DFD2] bg-white p-1.5 text-[#57534E] hover:text-[#991B1B]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Private Buyer Contact Info */}
              <div className="border border-[#E6DFD2] bg-[#FAF7F2] p-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-[#102A54]">
                      {copy.customRequests.buyerNameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder={copy.customRequests.buyerNamePlaceholder}
                      className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#102A54]">
                      {copy.customRequests.buyerWhatsappLabel} *
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      required
                      value={buyerWhatsapp}
                      onChange={(e) => setBuyerWhatsapp(e.target.value)}
                      placeholder={copy.customRequests.buyerWhatsappPlaceholder}
                      className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#102A54]">
                      {copy.customRequests.buyerEmailLabel}
                    </label>
                    <input
                      type="email"
                      dir="ltr"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder={copy.customRequests.buyerEmailPlaceholder}
                      className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3 py-2 text-sm focus:border-[#102A54] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {errorMsg && (
                <div className="border border-[#991B1B]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="flex items-center gap-2 border border-[#B58D45]/50 bg-[#FAF7F2] px-4 py-3 text-xs font-medium text-[#102A54]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B58D45]" aria-hidden="true" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#102A54] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#183B75] disabled:opacity-60"
              >
                <Plus className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
                <span>
                  {submitting ? copy.customRequests.submitting : copy.customRequests.submitButton}
                </span>
              </button>
            </div>
          </form>

          {/* Customer Custom Orders List */}
          <div className="lg:col-span-5">
            <div className="border border-[#E6DFD2] bg-white p-6 sm:p-8">
              <h3 className="font-display border-b border-[#E6DFD2] pb-4 text-2xl font-semibold text-[#102A54]">
                {copy.customRequests.boardTitle}
              </h3>

              {customRequests.length === 0 ? (
                <p className="mt-5 text-sm text-[#57534E]">{copy.customRequests.boardEmpty}</p>
              ) : (
                <ul className="mt-5 divide-y divide-[#E6DFD2]">
                  {customRequests.map((req) => {
                    const isClosedOrClaimed = req.status !== 'open';
                    return (
                      <li key={req.id} className="py-5 first:pt-0 last:pb-0">
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-[11px] font-semibold text-[#B58D45]">
                            {copy.catalog.categories[req.category]}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 border px-2.5 py-0.5 text-[11px] font-medium ${
                              isClosedOrClaimed
                                ? 'border-[#102A54]/30 bg-[#102A54] text-white'
                                : 'border-[#E6DFD2] bg-[#FAF7F2] text-[#102A54]'
                            }`}
                          >
                            {isClosedOrClaimed && <Lock className="h-3 w-3" aria-hidden="true" />}
                            <span>{copy.customRequests.requestStatuses[req.status]}</span>
                          </span>
                        </div>

                        <h4 className="mt-1.5 text-base font-semibold text-[#102A54]">
                          {req.title}
                        </h4>

                        <div className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5 border border-[#E6DFD2] bg-[#FAF7F2] p-3 text-xs text-[#57534E]">
                          <div>
                            {copy.customRequests.dimensionsPrefix}{' '}
                            <strong className="font-medium text-[#171717]">
                              {req.dimensions}
                            </strong>
                          </div>
                          <div>
                            {copy.customRequests.sizePrefix}{' '}
                            <strong className="font-medium text-[#171717]">{req.size}</strong>
                          </div>
                          <div>
                            {copy.customRequests.colorPrefix}{' '}
                            <strong className="font-medium text-[#171717]">{req.color}</strong>
                          </div>
                          <div>
                            {copy.customRequests.budgetPrefix}{' '}
                            <strong className="font-semibold text-[#102A54] tabular-nums">
                              ${req.budgetUsd} USD
                            </strong>
                          </div>
                          <div>
                            {copy.customRequests.targetDatePrefix}{' '}
                            <strong dir="ltr" className="font-medium text-[#171717] tabular-nums">
                              {req.targetDate}
                            </strong>
                          </div>
                          <div>
                            {copy.customRequests.destinationPrefix}{' '}
                            <span className="text-[#171717]">{req.destinationCountry}</span>
                          </div>
                        </div>

                        <p className="mt-2.5 text-xs leading-relaxed text-[#57534E]">
                          {req.specifications}
                        </p>

                        {req.referenceImageUrl && (
                          <img
                            src={req.referenceImageUrl}
                            alt={req.title}
                            className="mt-3 h-24 w-32 border border-[#E6DFD2] object-cover"
                          />
                        )}

                        {req.assignedArtisanName && (
                          <p className="mt-2.5 text-xs font-semibold text-[#102A54]">
                            {copy.customRequests.assignedToPrefix} {req.assignedArtisanName}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
