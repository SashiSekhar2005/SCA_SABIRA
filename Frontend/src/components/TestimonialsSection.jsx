import { useState } from 'react'
import bhaktikantaImg from '../assets/testimonials/BHAKTIKANTA PATRA.jpg'
import deepakImg from '../assets/testimonials/DEEPAK KUMAR MOHALIK.jpeg'
import clientExtra1Img from '../assets/testimonials/file_000000001c6082118868a4eb7bd2e866.webp'
import headsirImg from '../assets/testimonials/Headsir.jpg'
import clientExtra2Img from '../assets/testimonials/IMG-20261222-WA0019.jpg.webp'
import indian1 from '../assets/testimonials/indian-1.jpg'
import indian2 from '../assets/testimonials/indian-2.jpg'
import indian3 from '../assets/testimonials/indian-3.jpg'
import indian4 from '../assets/testimonials/indian-4.jpg'
import indian5 from '../assets/testimonials/indian-5.jpg'
import indian6 from '../assets/testimonials/indian-6.jpg'
import indian7 from '../assets/testimonials/indian-7.jpg'
import indian8 from '../assets/testimonials/indian-8.jpg'
import jayashreeImg from '../assets/testimonials/JAYASHREE DAS.webp'
import jyotshnaraniImg from '../assets/testimonials/JYOTSHNARANI MAHAKUD.jpeg'
import kanakalataImg from '../assets/testimonials/KANAKALATA DAS.jpeg'
import kiranImg from '../assets/testimonials/KIRAN KUMAR BEHERA.jpeg'
import mamataImg from '../assets/testimonials/MAMATA NAYAK.jpeg'
import manamanjariImg from '../assets/testimonials/MANAMANJARI BISWAL.jpeg'
import pravakarImg from '../assets/testimonials/PRAVAKAR BEHERA.webp'
import pujaImg from '../assets/testimonials/PUJA RANI BISWAL.jpeg'
import rabindraImg from '../assets/testimonials/RABINDRA KUMAR PATRA.jpeg'
import sabitaImg from '../assets/testimonials/SABITA SAHU.jpeg'
import santilataImg from '../assets/testimonials/SANTILATA NAYAK.jpeg'
import shradhanjaliImg from '../assets/testimonials/SHRADHANJALI ROUL.webp'
import surjitImg from '../assets/testimonials/SURJIT NAYAK.jpeg'
import umeshImg from '../assets/testimonials/UMESH CHANDRA SHIAL.webp'

const STUDENT_TESTIMONIALS = [
  {
    id: 'st-1',
    name: 'ଭକ୍ତିକାନ୍ତ ପାତ୍ର',
    role: 'OS-CIT ଛାତ୍ର · ସାବିରା',
    photo: bhaktikantaImg,
    rating: 5,
    quote:
      'ଏଠାରେ ପ୍ରତିଦିନ ପ୍ରାକ୍ଟିକାଲ୍ କମ୍ପ୍ୟୁଟର ଲ୍ୟାବ୍ ଏବଂ MS Office ଶିକ୍ଷା ମୋର ଆତ୍ମବିଶ୍ୱାସ ବହୁତ ବଢ଼ାଇଛି। ଶିକ୍ଷକମାନେ ବହୁତ ସରଳ ଭାବରେ ବୁଝାନ୍ତି।',
  },
  {
    id: 'st-2',
    name: 'ଦୀପକ କୁମାର ମହାଳିକ',
    role: 'PGDCA ଛାତ୍ର · ସାବିରା',
    photo: deepakImg,
    rating: 5,
    quote:
      'PGDCA କୋର୍ସରେ ପ୍ରୋଗ୍ରାମିଂ, SQL ଏବଂ Tally Prime (GST) କାମ ବହୁତ ଭଲ ଭାବେ ଶିଖିଲି। ସରକାରୀ ଚାକିରି ପରୀକ୍ଷା ପାଇଁ ଏହା ବହୁତ ଉପଯୋଗୀ ହୋଇଛି।',
  },
  {
    id: 'st-3',
    name: 'ଜୟଶ୍ରୀ ଦାସ',
    role: "OS-CIT 'A+' ଡିପ୍ଲୋମା ଛାତ୍ରୀ",
    photo: jayashreeImg,
    rating: 5,
    quote:
      'ଓଡ଼ିଆ ଏବଂ ଇଂରାଜୀ ଉଭୟ ମାଧ୍ୟମରେ କମ୍ପ୍ୟୁଟର ଶିଖିବା ବହୁତ ସହଜ ହେଲା। ପ୍ରତ୍ୟେକ ଛାତ୍ରଛାତ୍ରୀଙ୍କ ପାଇଁ ଅଲଗା କମ୍ପ୍ୟୁଟର ସୁବିଧା ଅଛି।',
  },
  {
    id: 'st-4',
    name: 'ଜ୍ୟୋତ୍ସ୍ନାରାଣୀ ମହାକୁଡ଼',
    role: "OS-CIT 'A' ଛାତ୍ରୀ · ସାବିରା",
    photo: jyotshnaraniImg,
    rating: 5,
    quote:
      'ଆଡଭାନ୍ସଡ୍ Excel ଏବଂ ଡାଟା ଏଣ୍ଟ୍ରି ପ୍ରାକ୍ଟିସ୍ ମୋତେ ଅଫିସ୍ କାମ ପାଇଁ ସମ୍ପୂର୍ଣ୍ଣ ପ୍ରସ୍ତୁତ କରିଛି। ଦୈନିକ ପ୍ରାକ୍ଟିକାଲ୍ କ୍ଲାସ୍ ସବୁଠାରୁ ଭଲ।',
  },
  {
    id: 'st-5',
    name: 'କିରଣ କୁମାର ବେହେରା',
    role: 'OS-CIT ଓ Tally Prime ଛାତ୍ର',
    photo: kiranImg,
    rating: 5,
    quote:
      'GST ବିଲିଂ, ଇଣ୍ଟରନେଟ୍ ବ୍ରାଉଜିଂ ଏବଂ ଅନଲାଇନ୍ ଫର୍ମ ଆବେଦନ କାମ ଏଠାରେ ସହଜରେ ଶିଖିଲି। ସ୍ମାର୍ଟ କମ୍ପ୍ୟୁଟର ଏକାଡେମୀ ସର୍ବୋତ୍ତମ।',
  },
  {
    id: 'st-6',
    name: 'ପୂଜା ରାଣୀ ବିଶ୍ୱାଳ',
    role: 'PGDCA ଛାତ୍ରୀ · ବାଲେଶ୍ୱର',
    photo: pujaImg,
    rating: 5,
    quote:
      '୧ ବର୍ଷର କୋର୍ସରେ ଗ୍ରାଫିକ୍ ଡିଜାଇନ୍, ୱେବ୍ ବେସିକ୍ସ ଏବଂ ପ୍ରୋଜେକ୍ଟ ୱାର୍କ ଶିଖି ମୁଁ ଏବେ ନିଜର କ୍ୟାରିଅର୍ ଗଢ଼ିପାରୁଛି।',
  },
  {
    id: 'st-7',
    name: 'ଶ୍ରଦ୍ଧାଞ୍ଜଳି ରାଉଳ',
    role: "OS-CIT 'A' ଛାତ୍ରୀ",
    photo: shradhanjaliImg,
    rating: 5,
    quote:
      'ଶିକ୍ଷକମାନଙ୍କ ବ୍ୟକ୍ତିଗତ ଧ୍ୟାନ ଏବଂ ସରଳ ଓଡ଼ିଆ ନୋଟ୍ସ ଯୋଗୁଁ କଠିନ ବିଷୟଗୁଡ଼ିକ ମଧ୍ୟ ବହୁତ ସହଜରେ ବୁଝିହେଲା।',
  },
  {
    id: 'st-8',
    name: 'ସୁରଜିତ୍ ନାୟକ',
    role: 'OS-CIT ଛାତ୍ର · ସୋରୋ',
    photo: surjitImg,
    rating: 5,
    quote:
      'ଆଗରୁ କମ୍ପ୍ୟୁଟର ଚଳାଇବାକୁ ଡର ଲାଗୁଥିଲା, କିନ୍ତୁ ଏଠାରେ ଦୈନିକ ପ୍ରାକ୍ଟିକାଲ୍ ଅଭ୍ୟାସ ଦ୍ୱାରା ମୁଁ ଏବେ ଟାଇପିଂ ଓ ଅନଲାଇନ୍ କାମ ଆରାମରେ କରୁଛି।',
  },
  {
    id: 'st-9',
    name: 'ଶୁଭମ୍ ମହାନ୍ତି',
    role: "OS-CIT 'A+' ଛାତ୍ର · ସାବିରା",
    photo: indian1,
    rating: 5,
    quote:
      'Student Portal ରେ ନୋଟ୍ସ, ଆଡମିଟ୍ କାର୍ଡ ଏବଂ ସାର୍ଟିଫିକେଟ୍ ସୁବିଧା ବହୁତ ଆଧୁନିକ ଓ ସହଜ। ସମସ୍ତଙ୍କ ପାଇଁ ଶିଖିବାର ଉତ୍ତମ ପରିବେଶ।',
  },
]

const PARENT_TESTIMONIALS = [
 
  {
    id: 'pr-2',
    name: 'କନକଲତା ଦାସ',
    role: "ଅଭିଭାବକ (OS-CIT 'A+' ଛାତ୍ରୀଙ୍କ ମାତା)",
    photo: kanakalataImg,
    rating: 5,
    quote:
      'ଝିଅ ପାଇଁ ଏକ ସୁରକ୍ଷିତ ଓ ବିଶ୍ୱସ୍ତ କମ୍ପ୍ୟୁଟର ଶିକ୍ଷା କେନ୍ଦ୍ର ଖୋଜୁଥିଲୁ। Smart Computer Academy ର ଶିକ୍ଷାଦାନ ଶୈଳୀ ଆମକୁ ବହୁତ ପସନ୍ଦ ଆସିଲା।',
  },
  {
    id: 'pr-3',
    name: 'ମମତା ନାୟକ',
    role: 'ଅଭିଭାବକ (OS-CIT ଛାତ୍ରଙ୍କ ମାତା)',
    photo: mamataImg,
    rating: 5,
    quote:
      'ମୋ ପୁଅର କମ୍ପ୍ୟୁଟର ପଢ଼ା ପ୍ରତି ଆଗ୍ରହ ବହୁତ ବଢ଼ିଛି। ଶିକ୍ଷକମାନେ ପିଲାଙ୍କ ଅଗ୍ରଗତି ବିଷୟରେ ନିୟମିତ ଅଭିଭାବକଙ୍କୁ ଜଣାନ୍ତି।',
  },
  {
    id: 'pr-4',
    name: 'ମନମଞ୍ଜରୀ ବିଶ୍ୱାଳ',
    role: 'ଅଭିଭାବକ · ସାବିରା',
    photo: manamanjariImg,
    rating: 5,
    quote:
      'କମ୍ ଫିସ୍ ରେ ସରକାରୀ ମାନ୍ୟତାପ୍ରାପ୍ତ OKCL ଓ OSOU ସାର୍ଟିଫିକେଟ୍ ଏବଂ ଉତ୍ତମ କମ୍ପ୍ୟୁଟର ଲ୍ୟାବ୍ ସୁବିଧା ଆମ ଅଞ୍ଚଳର ପିଲାଙ୍କ ପାଇଁ ବରଦାନ।',
  },
  {
    id: 'pr-5',
    name: 'ପ୍ରଭାକର ବେହେରା',
    role: 'ଅଭିଭାବକ (PGDCA ଛାତ୍ରଙ୍କ ପିତା)',
    photo: pravakarImg,
    rating: 5,
    quote:
      'ପ୍ରତିଦିନ ଥିଓରୀ ସହ ପ୍ରାକ୍ଟିକାଲ୍ କ୍ଲାସ୍ ହେଉଥିବାରୁ ପିଲାମାନେ କେବଳ ବହି ନୁହେଁ, କାମ କରି ଶିଖୁଛନ୍ତି। ସାବିରାର ସବୁଠାରୁ ଭଲ ଅନୁଷ୍ଠାନ।',
  },
  {
    id: 'pr-6',
    name: 'ରବୀନ୍ଦ୍ର କୁମାର ପାତ୍ର',
    role: 'ଅଭିଭାବକ · ବାସୁଦେବପୁର',
    photo: rabindraImg,
    rating: 5,
    quote:
      'ଅଭିଭାବକଙ୍କ ସହ ନିୟମିତ ଯୋଗାଯୋଗ ଏବଂ ପରୀକ୍ଷା ପ୍ରସ୍ତୁତି ଯୋଗୁଁ ମୋ ପିଲା ସରକାରୀ କମ୍ପ୍ୟୁଟର ପରୀକ୍ଷାରେ ଭଲ ନମ୍ବର ରଖିପାରିଛି।',
  },
  {
    id: 'pr-7',
    name: 'ସବିତା ସାହୁ',
    role: 'ଅଭିଭାବକ (DCA ଛାତ୍ରୀଙ୍କ ମାତା)',
    photo: sabitaImg,
    rating: 5,
    quote:
      'ପିଲାମାନଙ୍କ ସୁରକ୍ଷା, ସମୟାନୁବର୍ତ୍ତିତା ଏବଂ ଉତ୍ତମ ବ୍ୟବହାର ପାଇଁ ଆମେ ସମସ୍ତ ଅଭିଭାବକ Smart Computer Academy କୁ ଧନ୍ୟବାଦ ଜଣାଉଛୁ।',
  },
  {
    id: 'pr-8',
    name: 'ଶାନ୍ତିଲତା ନାୟକ',
    role: "ଅଭିଭାବକ (OS-CIT 'A' ଛାତ୍ରୀଙ୍କ ମାତା)",
    photo: santilataImg,
    rating: 5,
    quote:
      'ଘର ପାଖରେ ଏତେ ଭଲ କମ୍ପ୍ୟୁଟର ଲ୍ୟାବ୍ ଓ ଅନୁଭବୀ ଶିକ୍ଷକ ମିଳିବା ଆମ ପାଇଁ ବହୁତ ବଡ଼ ସୁବିଧା ହୋଇଛି।',
  },
  {
    id: 'pr-9',
    name: 'ଉମେଶ ଚନ୍ଦ୍ର ଶିଆଳ',
    role: 'ଅଭିଭାବକ · ସାବିରା',
    photo: umeshImg,
    rating: 5,
    quote:
      'ସ୍ୱଚ୍ଛ ଫିସ୍ ବ୍ୟବସ୍ଥା, ରସିଦ୍ ଏବଂ ଅନ୍ଲାଇନ୍ ପୋର୍ଟାଲ୍ ସୁବିଧା ଯୋଗୁଁ ଅଭିଭାବକମାନେ ସମ୍ପୂର୍ଣ୍ଣ ବିଶ୍ୱାସର ସହ ପିଲାଙ୍କୁ ପଠାଇପାରୁଛନ୍ତି।',
  },
]

const VIDEO_CLIENT_TESTIMONIALS = [
  {
    id: 'vc-1',
    name: 'ସୌମ୍ୟରଞ୍ଜନ ପାତ୍ର',
    role: 'YouTube କ୍ରିଏଟର୍ · ଓଡ଼ିଶା',
    photo: clientExtra1Img,
    rating: 5,
    quote:
      'ମୋ YouTube ଚ୍ୟାନେଲ୍‌ର ଭିଡିଓ ଏଡିଟିଂ, ଥମ୍ବନେଲ୍ ଏବଂ ସାଉଣ୍ଡ ମିକ୍ସିଂ କାମ ଏଠାରେ କରାଏ। ପ୍ରଫେସନାଲ୍ କ୍ୱାଲିଟି ଯୋଗୁଁ ମୋ ଭ୍ୟୁଜ୍ ବହୁତ ବଢ଼ିଛି।',
  },
  {
    id: 'vc-2',
    name: 'ଅନନ୍ୟା ପଣ୍ଡା',
    role: 'ଇଭେଣ୍ଟ ଓ ଭିଡିଓ କ୍ଲାଏଣ୍ଟ',
    photo: clientExtra2Img,
    rating: 5,
    quote:
      'ଆମ ପରିବାରର ଉତ୍ସବ ଭିଡିଓ ଏବଂ ହାଇଲାଇଟ୍ ରିଲ୍ ପାଇଁ Smart Creative Studio ବୁକ୍ କରିଥିଲୁ। କଲର୍ ଗ୍ରେଡିଂ ଓ ଏଡିଟିଂ ବହୁତ ସୁନ୍ଦର ଥିଲା।',
  },
  {
    id: 'vc-3',
    name: 'ପ୍ରିୟଙ୍କା ଦାସ',
    role: 'ସୋସିଆଲ୍ ମିଡିଆ କ୍ରିଏଟର୍',
    photo: indian2,
    rating: 5,
    quote:
      'ମୋ ଇନଷ୍ଟାଗ୍ରାମ୍ ରିଲ୍ ଏବଂ ପ୍ରମୋସନାଲ୍ ଭିଡିଓ ଏଡିଟିଂ ବହୁତ ଆକର୍ଷଣୀୟ ହୋଇଛି। ସମୟ ଭିତରେ କାମ ଡେଲିଭରି ମିଳେ।',
  },
  {
    id: 'vc-4',
    name: 'ରାକେଶ କୁମାର ବେହେରା',
    role: 'ଏଜୁକେସନ୍ ଭିଡିଓ କ୍ଲାଏଣ୍ଟ',
    photo: indian3,
    rating: 5,
    quote:
      'ମୋ ଅନ୍ଲାଇନ୍ କ୍ଲାସ୍ ଭିଡିଓ ସୁଟିଂ ଓ ଏଡିଟିଂ Smart Studio ରେ ବହୁତ ସଫା ସୁତୁରା ଭାବରେ କରାଯାଇଛି। ସାଉଣ୍ଡ ଓ ଭିଡିଓ କ୍ୱାଲିଟି ଶ୍ରେଷ୍ଠ।',
  },
  {
    id: 'vc-5',
    name: 'ସୋନାଲି ପଣ୍ଡା',
    role: 'ବ୍ରାଇଡାଲ୍ ଓ ଇଭେଣ୍ଟ କ୍ଲାଏଣ୍ଟ',
    photo: indian4,
    rating: 5,
    quote:
      'ଆମ ଉତ୍ସବର ପ୍ରତ୍ୟେକ ମୁହୂର୍ତ୍ତକୁ ବହୁତ ସୁନ୍ଦର ଭାବରେ ସଜାଇ ସିନେମାଟିକ୍ ଭିଡିଓ ତିଆରି କରିଛନ୍ତି। ପରିବାରର ସମସ୍ତେ ବହୁତ ଖୁସି।',
  },
  {
    id: 'vc-6',
    name: 'ଦେବାଶିଷ ସ୍ୱାଇଁ',
    role: 'ବିଜନେସ୍ ପ୍ରମୋସନ୍ କ୍ଲାଏଣ୍ଟ',
    photo: indian5,
    rating: 5,
    quote:
      'ଆମ ଦୋକାନର ବିଜ୍ଞାପନ ଭିଡିଓ ଓ ସୋସିଆଲ୍ ମିଡିଆ ରିଲ୍ ବହୁତ କ୍ରିଏଟିଭ୍ ଭାବରେ ତିଆରି କରିଛନ୍ତି। କାମର ମାନ ଓ ବ୍ୟବହାର ବହୁତ ଉତ୍ତମ।',
  },
  {
    id: 'vc-7',
    name: 'ପ୍ରକାଶ ନାୟକ',
    role: 'କର୍ପୋରେଟ୍ ଭିଡିଓ କ୍ଲାଏଣ୍ଟ',
    photo: indian6,
    rating: 5,
    quote:
      'ଅତ୍ୟାଧୁନିକ କ୍ୟାମେରା, ଷ୍ଟୁଡିଓ ଲାଇଟ୍ ଏବଂ ଦ୍ରୁତ ଭିଡିଓ ଡେଲିଭରୀ ପାଇଁ Smart Creative Studio ସବୁବେଳେ ମୋର ପ୍ରଥମ ପସନ୍ଦ।',
  },
  {
    id: 'vc-8',
    name: 'ରଶ୍ମିତା ପରିଡ଼ା',
    role: 'ୱେଡିଂ ଭିଡିଓ କ୍ଲାଏଣ୍ଟ',
    photo: indian7,
    rating: 5,
    quote:
      'ଆମ ବାହାଘର ଭିଡିଓ ଏବଂ ଟିଜର୍ ଦେଖି ସମସ୍ତେ ପ୍ରଶଂସା କଲେ। ବହୁତ କମ୍ ସମୟରେ ଚମତ୍କାର ଏଡିଟିଂ କରି ଦେଇଛନ୍ତି।',
  },
  {
    id: 'vc-9',
    name: 'ତପନ କୁମାର ବାରିକ୍',
    role: 'ଡକ୍ୟୁମେଣ୍ଟାରୀ ଓ ଭିଡିଓ କ୍ଲାଏଣ୍ଟ',
    photo: indian8,
    rating: 5,
    quote:
      'ଗ୍ରାଫିକ୍ସ, ଟାଇଟଲ୍ ଆନିମେସନ୍ ଏବଂ କ୍ରିଷ୍ଟାଲ୍ କ୍ଲିୟର୍ ଅଡିଓ ମିକ୍ସିଂ ପାଇଁ ଏଠାକାର ଷ୍ଟୁଡିଓ ଟିମ୍ ଅତ୍ୟନ୍ତ ଦକ୍ଷ।',
  },
]

function MarqueeRow({
  rowKey,
  label,
  badgeColor,
  items,
  reverse = false,
  durationClass,
  activeCardKey,
  onToggleCard,
}) {
  const loopItems = [...items, ...items]
  const hasActiveInRow = activeCardKey?.startsWith(`${rowKey}-`)

  return (
    <div className="space-y-3">
      {/* Row Category Label */}
      <div className="mx-auto flex w-full max-w-[1220px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2.5" lang="or">
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${badgeColor}`} aria-hidden="true" />
          <h3 className="text-sm font-extrabold tracking-wide text-[#0B1F3A] sm:text-base">
            {label}
          </h3>
        </div>
       
      </div>

      {/* Smooth Infinite Marquee with Hover (Desktop) + Tap Pop-up (Mobile) */}
      <div className="group relative w-full overflow-x-hidden py-5">
        <div
          className={`flex w-max gap-4 px-4 sm:gap-5 ${durationClass} group-hover:[animation-play-state:paused]`}
          style={{
            animationDirection: reverse ? 'reverse' : 'normal',
            animationPlayState: hasActiveInRow ? 'paused' : undefined,
          }}
        >
          {loopItems.map((item, idx) => {
            const cardKey = `${rowKey}-${item.id}-${idx}`
            const isPopped = activeCardKey === cardKey
            return (
              <article
                key={cardKey}
                lang="or"
                role="button"
                tabIndex={0}
                onClick={() => onToggleCard(cardKey)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onToggleCard(cardKey)
                  }
                }}
                className={`relative flex w-[275px] shrink-0 cursor-pointer flex-col justify-between rounded-2xl border bg-white p-4 transition-all duration-300 ease-out select-none sm:w-[350px] sm:p-5 ${
                  isPopped
                    ? 'z-30 -translate-y-2.5 scale-[1.04] border-[#C8972B] shadow-[0_24px_48px_-12px_rgba(11,31,58,0.28)]'
                    : 'border-slate-200/90 shadow-sm hover:z-30 hover:-translate-y-2.5 hover:scale-[1.04] hover:border-[#C8972B] hover:shadow-[0_24px_48px_-12px_rgba(11,31,58,0.25)] active:z-30 active:-translate-y-2 active:scale-[1.03] active:border-[#C8972B]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm tracking-wider text-amber-500" aria-label={`${item.rating} stars`}>
                      {'★'.repeat(item.rating)}
                    </div>
                    <span className="text-lg font-serif text-slate-300" aria-hidden="true">
                      &ldquo;
                    </span>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-[1.75] text-slate-700 sm:text-[14px]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3.5">
                  <img
                    src={item.photo}
                    alt={item.name}
                    className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover sm:h-11 sm:w-11"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <strong className="block truncate text-[13.5px] font-extrabold text-[#0B1F3A] sm:text-sm">
                      {item.name}
                    </strong>
                    <span className="block truncate text-[11px] font-medium text-slate-500 sm:text-xs">
                      {item.role}
                    </span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function TestimonialsSection() {
  const [activeCardKey, setActiveCardKey] = useState(null)

  const handleToggleCard = (cardKey) => {
    setActiveCardKey((prev) => (prev === cardKey ? null : cardKey))
  }

  return (
    <section
      className="relative bg-gradient-to-b from-[#f8fbff] to-white py-14 text-[#0B1F3A] lg:py-22 font-['Noto_Sans_Odia','Inter',system-ui,sans-serif]"
      aria-label="Student, parent, and video client reviews in Odia"
    >
      <div className="mx-auto mb-9 w-full max-w-[1220px] px-4 text-center sm:px-6" lang="or">
       
        <h2 className="mt-3 text-[26px] leading-tight font-extrabold tracking-tight text-[#0B1F3A] sm:text-[38px]">
          ଛାତ୍ରଛାତ୍ରୀ, ଅଭିଭାବକ ଏବଂ{' '}
          <span className="text-[#0B4EA2]">ଭିଡିଓ କ୍ଲାଏଣ୍ଟଙ୍କ ଅନୁଭୂତି</span>
        </h2>
        <p className="mx-auto mt-2.5 max-w-2xl text-[14.5px] leading-[1.75] text-slate-600 sm:text-base">
          ସାବିରା ଓ ଆଖପାଖ ଅଞ୍ଚଳର ଛାତ୍ରଛାତ୍ରୀ, ଅଭିଭାବକ ଏବଂ Smart Creative Studio ଗ୍ରାହକଙ୍କ ପ୍ରକୃତ ମତାମତ।
        </p>
      </div>

      {/* 3 Dedicated Rows: Students -> Parents -> Video Clients (27 unique photos) */}
      <div className="space-y-6">
        <MarqueeRow
          rowKey="students"
          label="୧. ଛାତ୍ରଛାତ୍ରୀଙ୍କ ମତାମତ (What Students Say)"
          badgeColor="bg-[#0B4EA2]"
          items={STUDENT_TESTIMONIALS}
          durationClass="animate-[tickerScroll_64s_linear_infinite]"
          activeCardKey={activeCardKey}
          onToggleCard={handleToggleCard}
        />

        <MarqueeRow
          rowKey="parents"
          label="୨. ଅଭିଭାବକଙ୍କ ମତାମତ (What Parents Say)"
          badgeColor="bg-[#1F7A4D]"
          items={PARENT_TESTIMONIALS}
          reverse
          durationClass="animate-[tickerScroll_70s_linear_infinite]"
          activeCardKey={activeCardKey}
          onToggleCard={handleToggleCard}
        />

        <MarqueeRow
          rowKey="clients"
          label="୩. ଭିଡିଓ ଓ ଷ୍ଟୁଡିଓ କ୍ଲାଏଣ୍ଟଙ୍କ ମତାମତ (What Video Clients Say)"
          badgeColor="bg-[#C8972B]"
          items={VIDEO_CLIENT_TESTIMONIALS}
          durationClass="animate-[tickerScroll_66s_linear_infinite]"
          activeCardKey={activeCardKey}
          onToggleCard={handleToggleCard}
        />
      </div>
    </section>
  )
}

export default TestimonialsSection
