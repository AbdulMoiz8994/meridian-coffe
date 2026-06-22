import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function FAQ() {
  return (
    <div className="w-full bg-background pt-12 pb-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        
        <header className="mb-16 text-center">
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">Frequently Asked Questions</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Everything you need to know about our coffee, subscriptions, and brewing methods.</p>
        </header>

        <div className="space-y-12">
          
          <section>
            <h2 className="font-serif text-3xl text-primary mb-6 border-b border-border pb-2">Shipping & Delivery</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-medium hover:text-primary">How long will it take to get my coffee?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  We roast to order every Monday and Wednesday. Orders placed before midnight the day prior will be included in the roast schedule. Shipping typically takes 2-4 business days depending on your location. You'll receive tracking information as soon as your coffee leaves our roastery.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg font-medium hover:text-primary">Do you ship internationally?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Currently, we only ship within the United States and Canada to ensure optimal freshness upon arrival. We are working on expanding our international shipping capabilities.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-medium hover:text-primary">What is your free shipping policy?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  We offer free standard shipping on all domestic orders over $50. All Devotee and Connoisseur tier Coffee Club subscriptions also include free shipping.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-primary mb-6 border-b border-border pb-2">Returns & Refunds</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg font-medium hover:text-primary">Can I return my coffee?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Because coffee is a perishable, roasted-to-order product, we cannot accept returns on roasted coffee. However, if there was an error with your order or you are unsatisfied with the quality, please contact us within 14 days of your roast date and we will make it right.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger className="text-lg font-medium hover:text-primary">What if my gear/merchandise is damaged?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Non-coffee items (brewers, mugs, apparel) can be returned within 30 days of purchase in unused condition with original packaging. If an item arrives damaged, please email us a photo immediately and we will send a replacement.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-primary mb-6 border-b border-border pb-2">Subscriptions</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-6">
                <AccordionTrigger className="text-lg font-medium hover:text-primary">How do I cancel or pause my subscription?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  You have full control over your subscription through your account portal. You can pause, skip a delivery, change your frequency, or cancel at any time—no questions asked.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-7">
                <AccordionTrigger className="text-lg font-medium hover:text-primary">Can I change the coffee I receive?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes! If you are on the Devotee or Connoisseur tiers, you can select specific coffees for your next delivery or let our roasters surprise you with our monthly curations.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-primary mb-6 border-b border-border pb-2">Brewing Guides</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-8">
                <AccordionTrigger className="text-lg font-medium hover:text-primary">Pour-Over (V60 / Chemex)</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <ol className="list-decimal pl-5 space-y-2 mt-2">
                    <li>Ratio: 1:15 (1g coffee to 15g water). Try 20g coffee to 300g water.</li>
                    <li>Grind: Medium-fine (like table salt).</li>
                    <li>Water: 200°F - 205°F (just off boil).</li>
                    <li>Bloom: Pour 40g of water, wait 45 seconds.</li>
                    <li>Pour: Slowly pour the remaining water in concentric circles.</li>
                    <li>Total brew time should be around 2:30 - 3:00 minutes.</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-9">
                <AccordionTrigger className="text-lg font-medium hover:text-primary">French Press</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <ol className="list-decimal pl-5 space-y-2 mt-2">
                    <li>Ratio: 1:12 (we recommend 30g coffee to 360g water).</li>
                    <li>Grind: Coarse (like sea salt).</li>
                    <li>Water: 200°F (just off boil).</li>
                    <li>Add water, stir gently, and place the lid on without plunging.</li>
                    <li>Wait exactly 4 minutes.</li>
                    <li>Plunge slowly and pour immediately to stop extraction.</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-10">
                <AccordionTrigger className="text-lg font-medium hover:text-primary">Espresso</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <ol className="list-decimal pl-5 space-y-2 mt-2">
                    <li>Ratio: 1:2 (18g in, 36g out).</li>
                    <li>Grind: Fine.</li>
                    <li>Tamp evenly with firm pressure.</li>
                    <li>Extraction time: 25-30 seconds.</li>
                    <li>Adjust grind finer if it pulls too fast, or coarser if it pulls too slow.</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

        </div>
      </div>
    </div>
  );
}
