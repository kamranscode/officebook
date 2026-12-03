"use client"

import { type UserSubscriptionPlan } from "~/types";
import { BtnManageBilling } from "./BtnManageBilling";
import { BtnSubscriptionCheckout } from "./BtnSubscriptionCheckout";
import { BtnUpdateSubscription } from "./BtnUpdateSubscription";
import { PeriodEndDisplay } from "./PeriodEndDisplay";
import { SubTier, UpdateSubTier } from "../constants/client/subscriptionTiers";
import { Alert } from "./Alert";
import { CardProduct } from "./CardProduct";
import { cardsConfig } from "~/constants/client/cards";


interface BillingProps extends React.HTMLAttributes<HTMLFormElement> {
    userSubscriptionPlan: UserSubscriptionPlan & {
        isCanceled: boolean
    };
}

/**
 * Container component for billing-related logic. Renders appropriate components based on
 * user subscription tier or unsubscribed. 
 * @param userSubscriptionPlan - this prop also includes isCanceled boolean.
 */
export const Billing: React.FC<BillingProps> = ({
    userSubscriptionPlan,
}) => {
    // Content for page
    const upgradeSubString = "To upgrade your subscription, please renew it first."
    const preTitleBlurb = "You are currently on the "
    const upgradeCardTitleToPro = "The Professional"
    const upgradeCardDescriptionToPro = "Optimize your workflow by gaining total access to all booking facilities."
    const upgradeCardTitleToPlusConference = "The Convener"
    const upgradeCardDescriptionToPlusConference = "Schedule the meetings you need instantly."
    const upgradeCardTitleToPlusPhone = "The Handler"
    const upgradeCardDescriptionToPlusPhone = "Be on standby for important calls."
    const upgradeCardTitleToBasic = "The Regular"
    const upgradeCardDescriptionToBasic = "Use the communal office space at your own schedule."


    // Tailwind control for styling
    const profileMainBox = "w-full"
    const profileHeader = "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    const subPlanTitle = "text-xl font-semibold text-slate-900"
    const subPlanTitleFragment = "ml-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-indigo-700"
    const subPlanDescription = "mt-2 text-sm text-slate-600"
    const profileHeaderInterior = "mt-5 flex flex-wrap items-center justify-between gap-4"

    const profileSecondBox = "mt-8 mb-16 flex flex-col w-full gap-6"
    const upgradeCardBase = "w-full rounded-2xl border border-slate-200 p-6 shadow-sm"
    const upgradeCardDescription = "py-2 text-sm text-slate-300"
    const upgradeCardTitle = "flex justify-between text-lg font-bold text-white"

    const upgradeCardToPro = `${upgradeCardBase} bg-gradient-to-r from-slate-900 to-indigo-950`
    const upgradeCardToPlusConference = `${upgradeCardBase} bg-gradient-to-r from-slate-900 to-slate-800`
    const upgradeCardToPlusPhone = `${upgradeCardBase} bg-gradient-to-r from-slate-900 to-slate-800`
    const upgradeCardToBasic = `${upgradeCardBase} bg-gradient-to-r from-slate-800 to-slate-700`

    // The control flow is a simple if / else if / else that determines the user "profile"
    // 
    // |--- IF subscription-is-pro
    // |    |--- render UI profile for pro
    // |
    // |--- ELSE IF subscription-is-plus-phone
    // |    |--- render UI profile for plus-phone
    // |
    // |--- ELSE IF subscription-is-plus-conference
    // |    |--- render UI profile for plus-conference
    // |
    // |--- ELSE IF subscription-is-basic
    // |    |--- render UI profile for basic
    // |
    // |--- ELSE
    // |    |--- render UI profile for flexpay

    if (userSubscriptionPlan.isPro) {
        return(
            <div className={profileMainBox}>
                <div className={profileHeader}>
                   <h2 className={subPlanTitle}>{preTitleBlurb}
                        <span className={subPlanTitleFragment}>{userSubscriptionPlan.name}</span></h2>
                    <p className={subPlanDescription}>{userSubscriptionPlan.description}</p>
                    <div className={profileHeaderInterior}>
                        <BtnManageBilling />
                        <PeriodEndDisplay 
                            isCanceled={userSubscriptionPlan.isCanceled}
                            stripeCurrentPeriodEnd={userSubscriptionPlan.stripeCurrentPeriodEnd}
                        />  
                    </div>
                </div>

                <div className={profileSecondBox}>
                    {userSubscriptionPlan.isCanceled ? (
                        <Alert text={upgradeSubString} dark={true} />
                    ) : (
                        <>
                            <div className={upgradeCardToPlusConference}>
                                <h2 className={upgradeCardTitle}>{upgradeCardTitleToPlusConference}</h2>
                                <p className={upgradeCardDescription}>{upgradeCardDescriptionToPlusConference}</p>
                                <CardProduct 
                                    data={cardsConfig.conference}
                                    active={false}
                                    wider={true}
                                >
                                    <BtnUpdateSubscription
                                            subTierToUpdate={UpdateSubTier.toPlusConference}
                                            btnText="Downgrade to"
                                        />
                                </CardProduct>
                            </div>

                            <div className={upgradeCardToPlusPhone}>
                                <h2 className={upgradeCardTitle}>{upgradeCardTitleToPlusPhone}</h2>
                                <p className={upgradeCardDescription}>{upgradeCardDescriptionToPlusPhone}</p>
                                <CardProduct 
                                    data={cardsConfig.phone}
                                    active={false}
                                    wider={true}
                                >
                                    <BtnUpdateSubscription
                                        subTierToUpdate={UpdateSubTier.toPlusPhone}
                                        btnText="Downgrade to"
                                    />
                                </CardProduct>
                            </div>

                            <div className={upgradeCardToBasic}>
                                <h2 className={upgradeCardTitle}>{upgradeCardTitleToBasic}</h2>
                                <p className={upgradeCardDescription}>{upgradeCardDescriptionToBasic}</p>
                                <CardProduct 
                                    data={cardsConfig.basic}
                                    active={false}
                                    wider={true}
                                >
                                    <BtnUpdateSubscription
                                        subTierToUpdate={UpdateSubTier.toBasic}
                                        btnText="Downgrade to"
                                    />
                                </CardProduct>
                            </div>
                        </>
                    )}
                </div>
            </div>
        );
    } else if (userSubscriptionPlan.isPlusPhone) {
        return(
            <div className={profileMainBox}>
                <div className={profileHeader}>
                   <h2 className={subPlanTitle}>{preTitleBlurb}
                        <span className={subPlanTitleFragment}>{userSubscriptionPlan.name}</span></h2>
                    <p className={subPlanDescription}>{userSubscriptionPlan.description}</p>
                    <div className={profileHeaderInterior}>
                        <BtnManageBilling />
                        <PeriodEndDisplay 
                            isCanceled={userSubscriptionPlan.isCanceled}
                            stripeCurrentPeriodEnd={userSubscriptionPlan.stripeCurrentPeriodEnd}
                        />  
                    </div>
                </div>

                <div className={profileSecondBox}>
                    {userSubscriptionPlan.isCanceled ? (
                        <Alert text={upgradeSubString} dark={true} />
                    ) : (
                        <>  
                            <div className="flex flex-col justify-center items-center">
                                <div className="w-64">
                                    <Alert text="Need more? Or perhaps less? Consider updating your plan!" dark={true} />
                                </div>
                            </div>

                            <div className={upgradeCardToPro}>
                                <h2 className={upgradeCardTitle}>{upgradeCardTitleToPro}</h2>
                                <p className={upgradeCardDescription}>{upgradeCardDescriptionToPro}</p>
                                <CardProduct 
                                    data={cardsConfig.pro}
                                    active={false}
                                    wider={true}
                                >
                                    <BtnUpdateSubscription
                                        subTierToUpdate={UpdateSubTier.toPro}
                                        btnText="Upgrade to"
                                    />
                                </CardProduct>
                            </div>

                            <div className={upgradeCardToPlusConference}>
                                <h2 className={upgradeCardTitle}>{upgradeCardTitleToPlusConference}</h2>
                                <p className={upgradeCardDescription}>{upgradeCardDescriptionToPlusConference}</p>
                                <CardProduct 
                                    data={cardsConfig.conference}
                                    active={false}
                                    wider={true}
                                >
                                    <BtnUpdateSubscription
                                        subTierToUpdate={UpdateSubTier.toPlusConference}
                                        btnText="Change to"
                                    />
                                </CardProduct>
                            </div>

                            <div className={upgradeCardToBasic}>
                                <h2 className={upgradeCardTitle}>{upgradeCardTitleToBasic}</h2>
                                <p className={upgradeCardDescription}>{upgradeCardDescriptionToBasic}</p>
                                <CardProduct 
                                    data={cardsConfig.basic}
                                    active={false}
                                    wider={true}
                                >
                                    <BtnUpdateSubscription
                                        subTierToUpdate={UpdateSubTier.toBasic}
                                        btnText="Downgrade to"
                                    />
                                </CardProduct>
                            </div>
                        </>
                    )}
                </div>
            </div>
        );
    } else if (userSubscriptionPlan.isPlusConference) {
        return(
            <div className={profileMainBox}>
                <div className={profileHeader}>
                   <h2 className={subPlanTitle}>{preTitleBlurb}
                        <span className={subPlanTitleFragment}>{userSubscriptionPlan.name}</span></h2>
                    <p className={subPlanDescription}>{userSubscriptionPlan.description}</p>
                    <div className={profileHeaderInterior}>
                        <BtnManageBilling />
                        <PeriodEndDisplay 
                            isCanceled={userSubscriptionPlan.isCanceled}
                            stripeCurrentPeriodEnd={userSubscriptionPlan.stripeCurrentPeriodEnd}
                        />  
                    </div>
                </div>

                <div className={profileSecondBox}>
                    {userSubscriptionPlan.isCanceled ? (
                        <Alert text={upgradeSubString} dark={true} />
                    ) : (
                        <>  
                            <div className="flex flex-col justify-center items-center">
                                <div className="w-64">
                                    <Alert text="Need more? Or perhaps less? Consider updating your plan!" dark={true} />
                                </div>
                            </div>

                            <div className={upgradeCardToPro}>
                                <h2 className={upgradeCardTitle}>{upgradeCardTitleToPro}</h2>
                                <p className={upgradeCardDescription}>{upgradeCardDescriptionToPro}</p>
                                <CardProduct 
                                    data={cardsConfig.pro}
                                    active={false}
                                    wider={true}
                                >
                                    <BtnUpdateSubscription
                                        subTierToUpdate={UpdateSubTier.toPro}
                                        btnText="Upgrade to"
                                    />
                                </CardProduct>
                            </div>

                            <div className={upgradeCardToPlusPhone}>
                                <h2 className={upgradeCardTitle}>{upgradeCardTitleToPlusPhone}</h2>
                                <p className={upgradeCardDescription}>{upgradeCardDescriptionToPlusPhone}</p>
                                <CardProduct 
                                    data={cardsConfig.phone}
                                    active={false}
                                    wider={true}
                                >
                                    <BtnUpdateSubscription
                                        subTierToUpdate={UpdateSubTier.toPlusPhone}
                                        btnText="Change to"
                                    />
                                </CardProduct>
                            </div>
                            
                            <div className={upgradeCardToBasic}>
                                <h2 className={upgradeCardTitle}>{upgradeCardTitleToBasic}</h2>
                                <p className={upgradeCardDescription}>{upgradeCardDescriptionToBasic}</p>
                                <CardProduct 
                                    data={cardsConfig.basic}
                                    active={false}
                                    wider={true}
                                >
                                    <BtnUpdateSubscription
                                        subTierToUpdate={UpdateSubTier.toBasic}
                                        btnText="Downgrade to"
                                    />
                                </CardProduct>
                            </div>
                        </>
                    )}
                </div>
            </div>
        );
    } else if (userSubscriptionPlan.isBasic) {
        return(
            <div className={profileMainBox}>
                <div className={profileHeader}>
                   <h2 className={subPlanTitle}>{preTitleBlurb}
                        <span className={subPlanTitleFragment}>{userSubscriptionPlan.name}</span></h2>
                    <p className={subPlanDescription}>{userSubscriptionPlan.description}</p>
                    <div className={profileHeaderInterior}>
                        <BtnManageBilling />
                        <PeriodEndDisplay 
                            isCanceled={userSubscriptionPlan.isCanceled}
                            stripeCurrentPeriodEnd={userSubscriptionPlan.stripeCurrentPeriodEnd}
                        />  
                    </div>
                </div>
                
                <div className={profileSecondBox}>
                    {userSubscriptionPlan.isCanceled ? (
                        <Alert text={upgradeSubString} dark={true} />
                    ) : (
                        <>  
                            <div className="flex flex-col justify-center items-center">
                                <div className="w-64">
                                    <Alert text="Need more? Or perhaps less? Consider updating your plan!" dark={true} />
                                </div>
                            </div>

                            <div className={upgradeCardToPro}>
                                <h2 className={upgradeCardTitle}>{upgradeCardTitleToPro}</h2>
                                <p className={upgradeCardDescription}>{upgradeCardDescriptionToPro}</p>
                                <CardProduct 
                                    data={cardsConfig.pro}
                                    active={false}
                                    wider={true}
                                >
                                    <BtnUpdateSubscription
                                        subTierToUpdate={UpdateSubTier.toPro}
                                        btnText="Upgrade to"
                                    />
                                </CardProduct>
                            </div>
                            
                            <div className={upgradeCardToPlusConference}>
                                <h2 className={upgradeCardTitle}>{upgradeCardTitleToPlusConference}</h2>
                                <p className={upgradeCardDescription}>{upgradeCardDescriptionToPlusConference}</p>
                                <CardProduct 
                                    data={cardsConfig.conference}
                                    active={false}
                                    wider={true}
                                >
                                    <BtnUpdateSubscription
                                        subTierToUpdate={UpdateSubTier.toPlusConference}
                                        btnText="Upgrade to"
                                    />
                                </CardProduct>
                            </div>

                            <div className={upgradeCardToPlusPhone}>
                                <h2 className={upgradeCardTitle}>{upgradeCardTitleToPlusPhone}</h2>
                                <p className={upgradeCardDescription}>{upgradeCardDescriptionToPlusPhone}</p>
                                <CardProduct 
                                    data={cardsConfig.phone}
                                    active={false}
                                    wider={true}
                                >
                                    <BtnUpdateSubscription
                                        subTierToUpdate={UpdateSubTier.toPlusPhone}
                                        btnText="Upgrade to"
                                    />
                                </CardProduct>
                            </div>
                        </>
                    )}
                </div>
            </div>
        );
    } else {
        return(
            <div className={profileMainBox}>
                <div className={profileHeader}>
                   <h2 className={subPlanTitle}>{preTitleBlurb}
                        <span className={subPlanTitleFragment}>{userSubscriptionPlan.name}</span></h2>
                    <p className={subPlanDescription}>{userSubscriptionPlan.description}</p>
                    <div className={profileHeaderInterior}>
                       
                    </div>
                </div>

                <div className={profileSecondBox}>
                    <div className={upgradeCardToPro}>
                        <h2 className={upgradeCardTitle}>{upgradeCardTitleToPro}</h2>
                        <p className={upgradeCardDescription}>{upgradeCardDescriptionToPro}</p>
                        <CardProduct 
                            data={cardsConfig.pro}
                            active={false}
                            wider={true}
                        >
                            <BtnSubscriptionCheckout
                                subTier={SubTier.pro}
                            />
                        </CardProduct>
                        
                    </div>
                    
                    <div className={upgradeCardToPlusConference}>
                        <h2 className={upgradeCardTitle}>{upgradeCardTitleToPlusConference}</h2>
                        <p className={upgradeCardDescription}>{upgradeCardDescriptionToPlusConference}</p>
                        <CardProduct 
                            data={cardsConfig.conference}
                            active={false}
                            wider={true}
                        >
                            <BtnSubscriptionCheckout
                                subTier={SubTier.plusConference}
                            />
                        </CardProduct>
                    </div>

                    <div className={upgradeCardToPlusPhone}>
                        <h2 className={upgradeCardTitle}>{upgradeCardTitleToPlusPhone}</h2>
                        <p className={upgradeCardDescription}>{upgradeCardDescriptionToPlusPhone}</p>
                        <CardProduct 
                            data={cardsConfig.phone}
                            active={false}
                            wider={true}
                        >
                            <BtnSubscriptionCheckout
                                subTier={SubTier.plusPhone}
                            />
                        </CardProduct>
                    </div>

                    <div className={upgradeCardToBasic}>
                        <h2 className={upgradeCardTitle}>{upgradeCardTitleToBasic}</h2>
                        <p className={upgradeCardDescription}>{upgradeCardDescriptionToBasic}</p>
                        <CardProduct 
                            data={cardsConfig.basic}
                            active={false}
                            wider={true}
                        >
                            <BtnSubscriptionCheckout
                                subTier={SubTier.basic}
                            />
                        </CardProduct>
                    </div>
                </div>
            </div>
        );
    }
}
