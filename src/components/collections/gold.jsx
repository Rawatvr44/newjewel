import React from "react";
import "./GoldGrid.css";

export default function GoldGrid() {
  return (
    <div>
    <div className="gold-grid-container">

      {/* LEFT BIG CARD */}
      <div className="big-card">
      <img
  src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890257/goldneclacesets1_nrtcqe.jpg"
  alt="Necklace Sets"
/>

        <div className="gold-text">
          <h2>Gold Necklace Sets</h2>
          <p>Starting from ₹80,400*</p>
        </div>
      </div>

      {/* RIGHT SIDE FOUR CARDS */}
      <div className="small-card">
        <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890258/Homepage-Gold-bangle2_qc6jfd.jpg" alt="Gold Bangles" />
        <div className="gold-text small">
          <h3>Gold Bangles</h3>
          <p>Starting from ₹30,300*</p>
        </div>
      </div>







      <div className="small-card">
        <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890259/Homepage-Gold-chain33_fzwxux.jpg" alt="Gold Chains" />
        <div className="gold-text small">
          <h3>Gold Chains</h3>
          <p>Starting from ₹14,100*</p>
        </div>
      </div>

      <div className="small-card">
        <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890258/Homepage-Gold-earring44_ssyl4a.jpg" alt="Gold Earrings" />
        <div className="gold-text small">
          <h3>Gold Earrings</h3>
          <p>Starting from ₹8,500*</p>
        </div>
      </div>

      <div className="small-card">
        <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890257/Homepage-Gold-mangalsutra55_kdr04j.jpg" alt="Gold Mangalsutras" />
        <div className="gold-text small">
          <h3>Gold Mangalsutras</h3>
          <p>Starting from ₹49,900*</p>
        </div>
      </div>


</div>


<section className="jewelry-page-section">
    <div className="collection-header">
        <h2>Silver Collection</h2>
        <p>Where tradition meets silver sophistication!</p>
    </div>

    <div className="silver-grid-container">
        <div className="silver-item silver-coins-card">
            <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890266/Silver-coin-bar21_iibv3f.jpg" alt="" />
        </div>

        <div className="silver-item silver-articles-card">
            <div className="image-overlay-content">
                <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890266/Silver-Silver22_pm2iqk.jpg" alt="" />
            </div>
        </div>
    </div>

    <div className="collection-header earring-header">
        <h2>Earring Collection</h2>
        <p>Our Exclusive Earring Collection</p>
    </div>

    <div className="earring-grid-container">
        <div className="earring-item studs-card">
            <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890266/Studs31_byijps.jpg" alt="" />
        </div>

        <div className="earring-item jhumkas-card">
            <div className="earring-text-overlay">
                <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890257/Jhumkas32_hccqg9.jpg" alt="" />
            </div>
        </div>

        <div className="earring-item drops-card">
            <div className="earring-text-overlay">
             <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890257/Hoops34_spjpra.jpg" alt="" />
            </div>
        </div>

        <div className="earring-item hoops-card">
            <div className="earring-text-overlay">
             <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890257/Drops33_yw49mk.jpg" alt="" />
            </div>
        </div>
    </div>

</section>















<section className="category-section">
    <div className="category-grid">
        <div className="category-card">
            <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890258/gemstone-necklace41_xnhmpv.jpg" alt=""/>
            <h3>Necklaces</h3>
        </div>

        <div className="category-card">
            <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890258/Rings42_pshz2n.jpg" alt=""/>
            <h3>Rings</h3>
        </div>

        <div className="category-card">
            <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890257/Earrings43_dgsr1h.jpg" alt=""/>
            <h3>Earrings</h3>
        </div>

        <div className="category-card">
            <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763890257/gemstone-bangles44_ixogbj.jpg" alt=""/>
            <h3>Bangles</h3>
        </div>
    </div>
</section>


{/* <section class="platinum-section">

    <div class="platinum-header">
        <h2>Platinum Collection</h2>
        <p>Refine elegance with forever gleaming beauties</p>
    </div>

    <div class="platinum-grid">

        <div class="platinum-card">
            <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763892573/MSD-collection_i0f8ja.jpg" alt=""/>
        </div>

        <div class="platinum-card">
            <img src="https://res.cloudinary.com/dlkvqsrpb/image/upload/v1763892574/Men-in-Platinum_rcborp.jpg" alt=""/>
        </div>

    </div>

</section> */}






    </div>
  );
}
