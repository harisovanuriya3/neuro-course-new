import { getLegacyClinicalProvenance } from "./legacy-fiction-provenance";
import { orderFreshPatientChoices } from "./virtual-patient-release-order";
import { modules, type Language } from "./course";
import { m1PublishedId, m1Published } from "./virtual-patient-m1-published";
import { pontineCase, pontineCaseId } from "./virtual-patient-pontine";
import { m3Case, m3CaseId } from "./virtual-patient-m3-r2";
import { m4Case, m4CaseId } from "./virtual-patient-m4-r2";
import { m5Case, m5CaseId } from "./virtual-patient-m5-r2";
import { m7Case, m7CaseId } from "./virtual-patient-m7-r2";
import { m8Case, m8CaseId } from "./virtual-patient-m8-r2";
import { m9Case, m9CaseId } from "./virtual-patient-m9-r2";
import { visualCase, visualCaseId } from "./virtual-patient-visual-r2";
import { autonomicCase, autonomicCaseId } from "./virtual-patient-autonomic-r2";
import { m6Simulation, m6SimulationId } from "./virtual-patient-m6-simulation";
import { m13Recorded, m13RecordedId } from "./virtual-patient-m13-recorded";
import { m14Simulation, m14SimulationId } from "./virtual-patient-m14-simulation";
import { m21Recorded, m21RecordedId } from "./virtual-patient-m21-recorded";
import { m21SmellSimulation, m21SmellSimulationId } from "./virtual-patient-m21-smell-simulation";
import { m21VestibularRecorded, m21VestibularRecordedId } from "./virtual-patient-m21-vestibular-recorded";
import { m11Batch, m11BatchId } from "./virtual-patient-m11-batch";
import { m15Batch, m15BatchId } from "./virtual-patient-m15-batch";
import { m17Batch, m17BatchId } from "./virtual-patient-m17-batch";
import { m20Batch, m20BatchId } from "./virtual-patient-m20-batch";
import { m2Batch, m2BatchId } from "./virtual-patient-m2-batch";
import { m12Batch, m12BatchId } from "./virtual-patient-m12-batch";
import { m18Batch, m18BatchId } from "./virtual-patient-m18-batch";
import { m25Batch, m25BatchId } from "./virtual-patient-m25-batch";
import { m5R19, m5R19Id } from "./virtual-patient-m5-r19";
import { m16R19, m16R19Id } from "./virtual-patient-m16-r19";
import { m19R19, m19R19Id } from "./virtual-patient-m19-r19";
import { m23R19, m23R19Id } from "./virtual-patient-m23-r19";
import { m3R21, m3R21Id } from "./virtual-patient-m3-r21";
import { m7R21, m7R21Id } from "./virtual-patient-m7-r21";
import { m8R21, m8R21Id } from "./virtual-patient-m8-r21";
import { m24R21, m24R21Id } from "./virtual-patient-m24-r21";
import {m4R22, m4R22Id} from "./virtual-patient-m4-r22";
import {m9R22, m9R22Id} from "./virtual-patient-m9-r22";
import {m13R22, m13R22Id} from "./virtual-patient-m13-r22";
import {m22R22, m22R22Id} from "./virtual-patient-m22-r22";
import { m6R23, m6R23Id } from "./virtual-patient-m6-r23";
import { m10R23, m10R23Id } from "./virtual-patient-m10-r23";
import { m14R23, m14R23Id } from "./virtual-patient-m14-r23";
import { m25R23, m25R23Id } from "./virtual-patient-m25-r23";
import { m2R24, m2R24Id } from "./virtual-patient-m2-r24";
import { m11R24, m11R24Id } from "./virtual-patient-m11-r24";
import { m12R24, m12R24Id } from "./virtual-patient-m12-r24";
import { m18R24, m18R24Id } from "./virtual-patient-m18-r24";
import { m15R25, m15R25Id } from "./virtual-patient-m15-r25";
import { m16R25, m16R25Id } from "./virtual-patient-m16-r25";
import { m17R25, m17R25Id } from "./virtual-patient-m17-r25";
import { m19R25, m19R25Id } from "./virtual-patient-m19-r25";
import { m1R26, m1R26Id } from "./virtual-patient-m1-r26";
import { m5R26, m5R26Id } from "./virtual-patient-m5-r26";
import { m7R26, m7R26Id } from "./virtual-patient-m7-r26";
import { m20R26, m20R26Id } from "./virtual-patient-m20-r26";
import { m2R27, m2R27Id } from "./virtual-patient-m2-r27";
import { m3R27, m3R27Id } from "./virtual-patient-m3-r27";
import { m4R27, m4R27Id } from "./virtual-patient-m4-r27";
import { m6R27, m6R27Id } from "./virtual-patient-m6-r27";
import { m9R27, m9R27Id } from "./virtual-patient-m9-r27";
import { m10R27, m10R27Id } from "./virtual-patient-m10-r27";
import { m14R27, m14R27Id } from "./virtual-patient-m14-r27";
import { m22R27, m22R27Id } from "./virtual-patient-m22-r27";
import { m23R27, m23R27Id } from "./virtual-patient-m23-r27";
import { m24R27, m24R27Id } from "./virtual-patient-m24-r27";
import { m1R28, m1R28Id } from "./virtual-patient-m1-r28";
import { m2R28, m2R28Id } from "./virtual-patient-m2-r28";
import { m3R28, m3R28Id } from "./virtual-patient-m3-r28";
import { m4R28, m4R28Id } from "./virtual-patient-m4-r28";
import { m5R28, m5R28Id } from "./virtual-patient-m5-r28";
import { m6R28, m6R28Id } from "./virtual-patient-m6-r28";
import { m7R28, m7R28Id } from "./virtual-patient-m7-r28";
import { m8R28, m8R28Id } from "./virtual-patient-m8-r28";
import { m9R28, m9R28Id } from "./virtual-patient-m9-r28";
import { m10R28, m10R28Id } from "./virtual-patient-m10-r28";
import { m11R28, m11R28Id } from "./virtual-patient-m11-r28";
import { m12R28, m12R28Id } from "./virtual-patient-m12-r28";
import { m13R28, m13R28Id } from "./virtual-patient-m13-r28";
import { m14R28, m14R28Id } from "./virtual-patient-m14-r28";
import { m15R28, m15R28Id } from "./virtual-patient-m15-r28";
import { m16R28, m16R28Id } from "./virtual-patient-m16-r28";
import { m17R28, m17R28Id } from "./virtual-patient-m17-r28";
import { m18R28, m18R28Id } from "./virtual-patient-m18-r28";
import { m19R28, m19R28Id } from "./virtual-patient-m19-r28";
import { m25R28, m25R28Id } from "./virtual-patient-m25-r28";
import { m1R29, m1R29Id } from "./virtual-patient-m1-r29";
import { m2R29, m2R29Id } from "./virtual-patient-m2-r29";
import { m3R29, m3R29Id } from "./virtual-patient-m3-r29";
import { m4R29, m4R29Id } from "./virtual-patient-m4-r29";
import { m5R29, m5R29Id } from "./virtual-patient-m5-r29";
import { m8R29, m8R29Id } from "./virtual-patient-m8-r29";
import { m11R29, m11R29Id } from "./virtual-patient-m11-r29";
import { m12R29, m12R29Id } from "./virtual-patient-m12-r29";
import { m13R29, m13R29Id } from "./virtual-patient-m13-r29";
import { m15R29, m15R29Id } from "./virtual-patient-m15-r29";
import { m16R29, m16R29Id } from "./virtual-patient-m16-r29";
import { m17R29, m17R29Id } from "./virtual-patient-m17-r29";
import { m18R29, m18R29Id } from "./virtual-patient-m18-r29";
import { m19R29, m19R29Id } from "./virtual-patient-m19-r29";
import { m20R29, m20R29Id } from "./virtual-patient-m20-r29";
import { m21R29, m21R29Id } from "./virtual-patient-m21-r29";
import { m22R29, m22R29Id } from "./virtual-patient-m22-r29";
import { m23R29, m23R29Id } from "./virtual-patient-m23-r29";
import { m24R29, m24R29Id } from "./virtual-patient-m24-r29";
import { m25R29, m25R29Id } from "./virtual-patient-m25-r29";
import { m1R30, m1R30Id } from "./virtual-patient-m1-r30";
import { m6R30, m6R30Id } from "./virtual-patient-m6-r30";
import { m7R30, m7R30Id } from "./virtual-patient-m7-r30";
import { m8R30, m8R30Id } from "./virtual-patient-m8-r30";
import { m9R30, m9R30Id } from "./virtual-patient-m9-r30";
import { m10R30, m10R30Id } from "./virtual-patient-m10-r30";
import { m14R30, m14R30Id } from "./virtual-patient-m14-r30";
import { m20R30, m20R30Id } from "./virtual-patient-m20-r30";
import { m21R30, m21R30Id } from "./virtual-patient-m21-r30";
import { m22R30, m22R30Id } from "./virtual-patient-m22-r30";
import { m1R31, m1R31Id } from "./virtual-patient-m1-r31";
import { m2R31, m2R31Id } from "./virtual-patient-m2-r31";
import { m3R31, m3R31Id } from "./virtual-patient-m3-r31";
import { m4R31, m4R31Id } from "./virtual-patient-m4-r31";
import { m5R31, m5R31Id } from "./virtual-patient-m5-r31";
import { m6R31, m6R31Id } from "./virtual-patient-m6-r31";
import { m7R31, m7R31Id } from "./virtual-patient-m7-r31";
import { m8R31, m8R31Id } from "./virtual-patient-m8-r31";
import { m9R31, m9R31Id } from "./virtual-patient-m9-r31";
import { m11R31, m11R31Id } from "./virtual-patient-m11-r31";
import { m12R31, m12R31Id } from "./virtual-patient-m12-r31";
import { m13R31, m13R31Id } from "./virtual-patient-m13-r31";
import { m15R31, m15R31Id } from "./virtual-patient-m15-r31";
import { m16R31, m16R31Id } from "./virtual-patient-m16-r31";
import { m17R31, m17R31Id } from "./virtual-patient-m17-r31";
import { m18R31, m18R31Id } from "./virtual-patient-m18-r31";
import { m19R31, m19R31Id } from "./virtual-patient-m19-r31";
import { m23R31, m23R31Id } from "./virtual-patient-m23-r31";
import { m24R31, m24R31Id } from "./virtual-patient-m24-r31";
import { m25R31, m25R31Id } from "./virtual-patient-m25-r31";
import { m10R32, m10R32Id } from "./virtual-patient-m10-r32";
import { m11R32, m11R32Id } from "./virtual-patient-m11-r32";
import { m12R32, m12R32Id } from "./virtual-patient-m12-r32";
import { m13R32, m13R32Id } from "./virtual-patient-m13-r32";
import { m14R32, m14R32Id } from "./virtual-patient-m14-r32";
import { m15R32, m15R32Id } from "./virtual-patient-m15-r32";
import { m16R32, m16R32Id } from "./virtual-patient-m16-r32";
import { m20R32, m20R32Id } from "./virtual-patient-m20-r32";
import { m21R32, m21R32Id } from "./virtual-patient-m21-r32";
import { m22R32, m22R32Id } from "./virtual-patient-m22-r32";
import { m1R33, m1R33Id } from "./virtual-patient-m1-r33";
import { m2R33, m2R33Id } from "./virtual-patient-m2-r33";
import { m3R33, m3R33Id } from "./virtual-patient-m3-r33";
import { m4R33, m4R33Id } from "./virtual-patient-m4-r33";
import { m5R33, m5R33Id } from "./virtual-patient-m5-r33";
import { m6R33, m6R33Id } from "./virtual-patient-m6-r33";
import { m7R33, m7R33Id } from "./virtual-patient-m7-r33";
import { m8R33, m8R33Id } from "./virtual-patient-m8-r33";
import { m9R33, m9R33Id } from "./virtual-patient-m9-r33";
import { m10R33, m10R33Id } from "./virtual-patient-m10-r33";
import { m11R33, m11R33Id } from "./virtual-patient-m11-r33";
import { m12R33, m12R33Id } from "./virtual-patient-m12-r33";
import { m13R33, m13R33Id } from "./virtual-patient-m13-r33";
import { m14R33, m14R33Id } from "./virtual-patient-m14-r33";
import { m17R33, m17R33Id } from "./virtual-patient-m17-r33";
import { m18R33, m18R33Id } from "./virtual-patient-m18-r33";
import { m19R33, m19R33Id } from "./virtual-patient-m19-r33";
import { m23R33, m23R33Id } from "./virtual-patient-m23-r33";
import { m24R33, m24R33Id } from "./virtual-patient-m24-r33";
import { m25R33, m25R33Id } from "./virtual-patient-m25-r33";
import { m15R34, m15R34Id } from "./virtual-patient-m15-r34";
import { m16R34, m16R34Id } from "./virtual-patient-m16-r34";
import { m17R34, m17R34Id } from "./virtual-patient-m17-r34";
import { m18R34, m18R34Id } from "./virtual-patient-m18-r34";
import { m19R34, m19R34Id } from "./virtual-patient-m19-r34";
import { m20R34, m20R34Id } from "./virtual-patient-m20-r34";
import { m21R34, m21R34Id } from "./virtual-patient-m21-r34";
import { m22R34, m22R34Id } from "./virtual-patient-m22-r34";
import { m23R34, m23R34Id } from "./virtual-patient-m23-r34";
import { m24R34, m24R34Id } from "./virtual-patient-m24-r34";
import { m8R35, m8R35Id } from "./virtual-patient-m8-r35";
import { m10R35, m10R35Id } from "./virtual-patient-m10-r35";
import { m12R35, m12R35Id } from "./virtual-patient-m12-r35";
import { m14R35, m14R35Id } from "./virtual-patient-m14-r35";
import { m17R35, m17R35Id } from "./virtual-patient-m17-r35";
import { m18R35, m18R35Id } from "./virtual-patient-m18-r35";
import { m19R35, m19R35Id } from "./virtual-patient-m19-r35";
import { m20R35, m20R35Id } from "./virtual-patient-m20-r35";
import { m21R35, m21R35Id } from "./virtual-patient-m21-r35";
import { m25R35, m25R35Id } from "./virtual-patient-m25-r35";
import { m1R36, m1R36Id } from "./virtual-patient-m1-r36";
import { m2R36, m2R36Id } from "./virtual-patient-m2-r36";
import { m3R36, m3R36Id } from "./virtual-patient-m3-r36";
import { m4R36, m4R36Id } from "./virtual-patient-m4-r36";
import { m5R36, m5R36Id } from "./virtual-patient-m5-r36";
import { m6R36, m6R36Id } from "./virtual-patient-m6-r36";
import { m7R36, m7R36Id } from "./virtual-patient-m7-r36";
import { m12R36, m12R36Id } from "./virtual-patient-m12-r36";
import { m17R36, m17R36Id } from "./virtual-patient-m17-r36";
import { m19R36, m19R36Id } from "./virtual-patient-m19-r36";
import { m20R36, m20R36Id } from "./virtual-patient-m20-r36";
import { m21R36, m21R36Id } from "./virtual-patient-m21-r36";
import { m23R36, m23R36Id } from "./virtual-patient-m23-r36";
import { m24R36, m24R36Id } from "./virtual-patient-m24-r36";
import { m25R36, m25R36Id } from "./virtual-patient-m25-r36";
import { m17R37, m17R37Id } from "./virtual-patient-m17-r37";
import { m19R37, m19R37Id } from "./virtual-patient-m19-r37";
import { m21R37, m21R37Id } from "./virtual-patient-m21-r37";
import { m24R37, m24R37Id } from "./virtual-patient-m24-r37";
import { m25R37, m25R37Id } from "./virtual-patient-m25-r37";
import { m17R38, m17R38Id } from "./virtual-patient-m17-r38";
import { m1R39, m1R39Id } from "./virtual-patient-m1-r39";
import { m2R39, m2R39Id } from "./virtual-patient-m2-r39";
import { m3R39, m3R39Id } from "./virtual-patient-m3-r39";
import { m4R39, m4R39Id } from "./virtual-patient-m4-r39";
import { m5R39, m5R39Id } from "./virtual-patient-m5-r39";
import { m6R39, m6R39Id } from "./virtual-patient-m6-r39";
import { m7R39, m7R39Id } from "./virtual-patient-m7-r39";
import { m8R39, m8R39Id } from "./virtual-patient-m8-r39";
import { m9R39, m9R39Id } from "./virtual-patient-m9-r39";
import { m10R39, m10R39Id } from "./virtual-patient-m10-r39";
import { m11R39, m11R39Id } from "./virtual-patient-m11-r39";
import { m12R39, m12R39Id } from "./virtual-patient-m12-r39";
import { m13R39, m13R39Id } from "./virtual-patient-m13-r39";
import { m14R39, m14R39Id } from "./virtual-patient-m14-r39";
import { m15R39, m15R39Id } from "./virtual-patient-m15-r39";
import { m16R39, m16R39Id } from "./virtual-patient-m16-r39";
import { m22R39, m22R39Id } from "./virtual-patient-m22-r39";
import { m23R39, m23R39Id } from "./virtual-patient-m23-r39";
import { m24R39, m24R39Id } from "./virtual-patient-m24-r39";
import { m25R39, m25R39Id } from "./virtual-patient-m25-r39";
import { m1R40, m1R40Id } from "./virtual-patient-m1-r40";
import { m2R40, m2R40Id } from "./virtual-patient-m2-r40";
import { m3R40, m3R40Id } from "./virtual-patient-m3-r40";
import { m4R40, m4R40Id } from "./virtual-patient-m4-r40";
import { m5R40, m5R40Id } from "./virtual-patient-m5-r40";
import { m6R40, m6R40Id } from "./virtual-patient-m6-r40";
import { m7R40, m7R40Id } from "./virtual-patient-m7-r40";
import { m9R40, m9R40Id } from "./virtual-patient-m9-r40";
import { m11R40, m11R40Id } from "./virtual-patient-m11-r40";
import { m13R40, m13R40Id } from "./virtual-patient-m13-r40";
import { m15R40, m15R40Id } from "./virtual-patient-m15-r40";
import { m16R40, m16R40Id } from "./virtual-patient-m16-r40";
import { m17R40, m17R40Id } from "./virtual-patient-m17-r40";
import { m18R40, m18R40Id } from "./virtual-patient-m18-r40";
import { m19R40, m19R40Id } from "./virtual-patient-m19-r40";
import { m20R40, m20R40Id } from "./virtual-patient-m20-r40";
import { m21R40, m21R40Id } from "./virtual-patient-m21-r40";
import { m22R40, m22R40Id } from "./virtual-patient-m22-r40";
import { m23R40, m23R40Id } from "./virtual-patient-m23-r40";
import { m24R40, m24R40Id } from "./virtual-patient-m24-r40";
import { m25R41, m25R41Id } from "./virtual-patient-m25-r41";
import { m1R42, m1R42Id } from "./virtual-patient-m1-r42";
import { m2R42, m2R42Id } from "./virtual-patient-m2-r42";
import { m3R42, m3R42Id } from "./virtual-patient-m3-r42";
import { m4R42, m4R42Id } from "./virtual-patient-m4-r42";
import { m5R42, m5R42Id } from "./virtual-patient-m5-r42";
import { m6R42, m6R42Id } from "./virtual-patient-m6-r42";
import { m7R42, m7R42Id } from "./virtual-patient-m7-r42";
import { m8R42, m8R42Id } from "./virtual-patient-m8-r42";
import { m9R42, m9R42Id } from "./virtual-patient-m9-r42";
import { m10R42, m10R42Id } from "./virtual-patient-m10-r42";
import { m11R42, m11R42Id } from "./virtual-patient-m11-r42";
import { m12R42, m12R42Id } from "./virtual-patient-m12-r42";
import { m13R42, m13R42Id } from "./virtual-patient-m13-r42";
import { m14R42, m14R42Id } from "./virtual-patient-m14-r42";
import { m15R42, m15R42Id } from "./virtual-patient-m15-r42";
import { m16R42, m16R42Id } from "./virtual-patient-m16-r42";
import { m17R42, m17R42Id } from "./virtual-patient-m17-r42";
import { m18R42, m18R42Id } from "./virtual-patient-m18-r42";
import { m19R42, m19R42Id } from "./virtual-patient-m19-r42";
import { m20R42, m20R42Id } from "./virtual-patient-m20-r42";
import { m1R43, m1R43Id } from "./virtual-patient-m1-r43";
import { m2R43, m2R43Id } from "./virtual-patient-m2-r43";
import { m3R43, m3R43Id } from "./virtual-patient-m3-r43";
import { m4R43, m4R43Id } from "./virtual-patient-m4-r43";
import { m5R43, m5R43Id } from "./virtual-patient-m5-r43";
import { m6R43, m6R43Id } from "./virtual-patient-m6-r43";
import { m7R43, m7R43Id } from "./virtual-patient-m7-r43";
import { m9R43, m9R43Id } from "./virtual-patient-m9-r43";
import { m10R43, m10R43Id } from "./virtual-patient-m10-r43";
import { m11R43, m11R43Id } from "./virtual-patient-m11-r43";
import { m12R43, m12R43Id } from "./virtual-patient-m12-r43";
import { m13R43, m13R43Id } from "./virtual-patient-m13-r43";
import { m14R43, m14R43Id } from "./virtual-patient-m14-r43";
import { m15R43, m15R43Id } from "./virtual-patient-m15-r43";
import { m16R43, m16R43Id } from "./virtual-patient-m16-r43";
import { m21R43, m21R43Id } from "./virtual-patient-m21-r43";
import { m22R43, m22R43Id } from "./virtual-patient-m22-r43";
import { m23R43, m23R43Id } from "./virtual-patient-m23-r43";
import { m24R43, m24R43Id } from "./virtual-patient-m24-r43";
import { m25R43, m25R43Id } from "./virtual-patient-m25-r43";
import { m1R44, m1R44Id } from "./virtual-patient-m1-r44";
import { m2R44, m2R44Id } from "./virtual-patient-m2-r44";
import { m3R44, m3R44Id } from "./virtual-patient-m3-r44";
import { m4R44, m4R44Id } from "./virtual-patient-m4-r44";
import { m5R44, m5R44Id } from "./virtual-patient-m5-r44";
import { m6R44, m6R44Id } from "./virtual-patient-m6-r44";
import { m7R44, m7R44Id } from "./virtual-patient-m7-r44";
import { m9R44, m9R44Id } from "./virtual-patient-m9-r44";
import { m17R44, m17R44Id } from "./virtual-patient-m17-r44";
import { m19R44, m19R44Id } from "./virtual-patient-m19-r44";
import { m22R44, m22R44Id } from "./virtual-patient-m22-r44";
import { m23R44, m23R44Id } from "./virtual-patient-m23-r44";
import { m24R44, m24R44Id } from "./virtual-patient-m24-r44";
import { m25R44, m25R44Id } from "./virtual-patient-m25-r44";
import { m1R51, m1R51Id } from "./virtual-patient-m1-r51";
import { m2R51, m2R51Id } from "./virtual-patient-m2-r51";
import { m3R51, m3R51Id } from "./virtual-patient-m3-r51";
import { m4R51, m4R51Id } from "./virtual-patient-m4-r51";
import { m5R51, m5R51Id } from "./virtual-patient-m5-r51";
import { m6R51, m6R51Id } from "./virtual-patient-m6-r51";
import { m7R51, m7R51Id } from "./virtual-patient-m7-r51";
import { m9R51, m9R51Id } from "./virtual-patient-m9-r51";
import { m11R51, m11R51Id } from "./virtual-patient-m11-r51";
import { m13R51, m13R51Id } from "./virtual-patient-m13-r51";
import { m14R51, m14R51Id } from "./virtual-patient-m14-r51";
import { m15R51, m15R51Id } from "./virtual-patient-m15-r51";
import { m16R51, m16R51Id } from "./virtual-patient-m16-r51";
import { m17R51, m17R51Id } from "./virtual-patient-m17-r51";
import { m22R51, m22R51Id } from "./virtual-patient-m22-r51";
import { m23R51, m23R51Id } from "./virtual-patient-m23-r51";
import { m24R51, m24R51Id } from "./virtual-patient-m24-r51";
import { m25R51, m25R51Id } from "./virtual-patient-m25-r51";
import { m1R52, m1R52Id } from "./virtual-patient-m1-r52";
import { m2R52, m2R52Id } from "./virtual-patient-m2-r52";
import { m3R52, m3R52Id } from "./virtual-patient-m3-r52";
import { m4R52, m4R52Id } from "./virtual-patient-m4-r52";
import { m5R52, m5R52Id } from "./virtual-patient-m5-r52";
import { m6R52, m6R52Id } from "./virtual-patient-m6-r52";
import { m7R52, m7R52Id } from "./virtual-patient-m7-r52";
import { m11R52, m11R52Id } from "./virtual-patient-m11-r52";
import { m13R52, m13R52Id } from "./virtual-patient-m13-r52";
import { m15R52, m15R52Id } from "./virtual-patient-m15-r52";
import { m16R52, m16R52Id } from "./virtual-patient-m16-r52";
import { m17R52, m17R52Id } from "./virtual-patient-m17-r52";
import { m24R52, m24R52Id } from "./virtual-patient-m24-r52";
import { m25R52, m25R52Id } from "./virtual-patient-m25-r52";
import { m2R53, m2R53Id } from "./virtual-patient-m2-r53";
import { m3R53, m3R53Id } from "./virtual-patient-m3-r53";
import { m4R53, m4R53Id } from "./virtual-patient-m4-r53";
import { m5R53, m5R53Id } from "./virtual-patient-m5-r53";
import { m6R53, m6R53Id } from "./virtual-patient-m6-r53";
import { m15R53, m15R53Id } from "./virtual-patient-m15-r53";
import { m16R53, m16R53Id } from "./virtual-patient-m16-r53";
import { m17R53, m17R53Id } from "./virtual-patient-m17-r53";
import { m25R53, m25R53Id } from "./virtual-patient-m25-r53";
import { m2R54, m2R54Id } from "./virtual-patient-m2-r54";
import { m4R54, m4R54Id } from "./virtual-patient-m4-r54";
import { m5R54, m5R54Id } from "./virtual-patient-m5-r54";
import { m6R54, m6R54Id } from "./virtual-patient-m6-r54";
import { m16R54, m16R54Id } from "./virtual-patient-m16-r54";
import { m17R54, m17R54Id } from "./virtual-patient-m17-r54";
import { m25R54, m25R54Id } from "./virtual-patient-m25-r54";
import { m6R59, m6R59Id } from "./virtual-patient-m6-r59";
import { m22R59, m22R59Id } from "./virtual-patient-m22-r59";
import { m20R61, m20R61Id } from "./virtual-patient-m20-r61";
import { m24R61, m24R61Id } from "./virtual-patient-m24-r61";
import { m23Simulation, m23SimulationId } from "./virtual-patient-m23-simulation";
import { m24Recorded, m24RecordedId } from "./virtual-patient-m24-recorded";
import { withSimulationReferences } from "./virtual-patient-simulation-references";
import { topics } from "./course-foundation/topics";

type Localized = Record<Language, string>;

export type VirtualPatientStage = {
  id: string;
  title: string;
  situation: string;
  mentorPrompt: string;
  task: string;
  newData: string;
  mechanism: string;
  options: [
    { id: string; text: string; response: string; feedback: string },
    { id: string; text: string; response: string; feedback: string },
    { id: string; text: string; response: string; feedback: string },
  ];
  correctOption: number;
};

export type VirtualPatientCitation = { title:string; href:string };
export type VirtualPatientProvenance =
  | { kind:"published-case"; citations:VirtualPatientCitation[]; documented:string[]; adaptationNote:string }
  | { kind:"simulation"; citations:VirtualPatientCitation[]; documented:[]; adaptationNote:string };

export type VirtualPatientScenario = {
  id: string;
  moduleId: number;
  title: string;
  patient: string;
  profile: string;
  visualProfile: PatientVisualProfile | null;
  comparisonLink?: { href: string; title: string };
  opening: string;
  syntheticNote: string;
  provenance?: VirtualPatientProvenance;
  stages: VirtualPatientStage[];
  mechanismSummary: string;
};

export type PatientSex = "female" | "male";
export type PatientVisualAgeGroup = "young-adult" | "adult" | "senior-adult";
export type PatientVisualProfile = {
  age: number;
  sex: PatientSex;
  visualAgeGroup: PatientVisualAgeGroup;
  patientVisual: string;
  clinicalContext: "teaching-lab" | "neurology-clinic" | "rehabilitation";
};

type Seed = {
  moduleId: number;
  profile: Localized;
  opening: Localized;
  exam: Localized;
  investigation: Localized;
  conclusion: Localized;
};

const l = (RU: string, EN: string, KZ: string): Localized => ({ RU, EN, KZ });

const patientDemographics: Record<number, { age: number; sex: PatientSex; clinicalContext?: PatientVisualProfile["clinicalContext"] }> = {
  1:{age:42,sex:"female"}, 2:{age:24,sex:"female",clinicalContext:"teaching-lab"}, 3:{age:20,sex:"male",clinicalContext:"teaching-lab"},
  4:{age:22,sex:"female",clinicalContext:"teaching-lab"}, 5:{age:25,sex:"male",clinicalContext:"teaching-lab"}, 6:{age:21,sex:"female",clinicalContext:"teaching-lab"},
  7:{age:23,sex:"male",clinicalContext:"teaching-lab"}, 8:{age:36,sex:"female"}, 9:{age:31,sex:"male"}, 10:{age:47,sex:"female"},
  11:{age:39,sex:"male"}, 12:{age:58,sex:"female"}, 13:{age:44,sex:"male"}, 14:{age:50,sex:"female"},
  15:{age:28,sex:"male",clinicalContext:"teaching-lab"}, 16:{age:33,sex:"female"}, 17:{age:26,sex:"male",clinicalContext:"teaching-lab"},
  18:{age:46,sex:"female"}, 19:{age:37,sex:"male"}, 20:{age:41,sex:"female"}, 21:{age:29,sex:"male"},
  22:{age:34,sex:"female",clinicalContext:"teaching-lab"}, 23:{age:20,sex:"male",clinicalContext:"teaching-lab"},
  24:{age:27,sex:"female",clinicalContext:"teaching-lab"}, 25:{age:52,sex:"male",clinicalContext:"rehabilitation"},
};

function patientVisualProfile(moduleId: number): PatientVisualProfile {
  const patient = patientDemographics[moduleId];
  const visualAgeGroup: PatientVisualAgeGroup = patient.age <= 30 ? "young-adult" : patient.age <= 50 ? "adult" : "senior-adult";
  const fileAge = visualAgeGroup === "young-adult" ? "young" : visualAgeGroup === "senior-adult" ? "senior" : "adult";
  return {
    ...patient,
    visualAgeGroup,
    patientVisual: `/images/patients/${fileAge}-${patient.sex === "female" ? "woman" : "man"}.png`,
    clinicalContext: patient.clinicalContext ?? "neurology-clinic",
  };
}

const seeds: Seed[] = [
  { moduleId: 1, profile: l("Женщина, 42 года, офисный сотрудник", "Woman, 42, office worker", "42 жастағы әйел, кеңсе қызметкері"), opening: l("По ночам немеют большой, указательный и средний пальцы правой кисти; иногда трудно удерживать мелкие предметы.", "At night, the right thumb, index, and middle fingers become numb; small objects are sometimes difficult to hold.", "Түнде оң қолдың бас бармағы, сұқ және ортаңғы саусақтары ұйиды; кейде ұсақ заттарды ұстау қиындайды."), exam: l("Чувствительность снижена в I–III пальцах, V палец сохранён; сила мышц тенара слегка снижена.", "Sensation is reduced in digits I–III, digit V is spared, and thenar strength is mildly reduced.", "I–III саусақтардың сезімталдығы төмендеген, V саусақ сақталған, тенар бұлшықеттерінің күші сәл төмендеген."), investigation: l("Исследование проводимости срединного нерва через запястье выявляет замедление; данные нужно сопоставить с клинической картиной.", "Median-nerve conduction across the wrist is slowed; the result must be interpreted with the clinical pattern.", "Білек деңгейінде ортаңғы жүйкенің өткізгіштігі баяулаған; нәтижені клиникалық көрініспен салыстыру қажет."), conclusion: l("Рабочая локализация — компрессия срединного нерва на уровне запястья; это учебный случай, а не индивидуальное заключение.", "The working localization is median-nerve compression at the wrist; this is a teaching case, not an individual diagnosis.", "Жұмыс локализациясы — білек деңгейіндегі ортаңғы жүйкенің қысылуы; бұл жеке диагноз емес, оқу жағдайы.") },
  { moduleId: 2, profile: l("Доброволец, 24 года, участник учебного исследования", "Volunteer, 24, in a teaching study", "24 жастағы ерікті, оқу зерттеуінің қатысушысы"), opening: l("Во время регистрации ЭЭГ амплитуда сигнала меняется после открывания глаз.", "During EEG recording, signal amplitude changes after the eyes are opened.", "ЭЭГ тіркеу кезінде көзді ашқаннан кейін сигнал амплитудасы өзгереді."), exam: l("Повторение пробы воспроизводит изменение, но движение век добавляет артефакт.", "Repeating the task reproduces the change, while eyelid movement adds an artifact.", "Сынаманы қайталау өзгерісті қайта көрсетеді, ал қабақ қозғалысы артефакт қосады."), investigation: l("Сравнивают одинаковые эпохи записи, контроль артефактов и несколько повторов условия.", "Matched recording epochs, artifact control, and repeated trials are compared.", "Бірдей жазба кезеңдері, артефакт бақылауы және бірнеше қайталау салыстырылады."), conclusion: l("Наблюдение поддерживает реактивность ритма, но не позволяет делать клинический вывод по одной записи.", "The observation supports rhythm reactivity but does not justify a clinical conclusion from one trace.", "Бақылау ырғақ реактивтілігін қолдайды, бірақ бір жазба бойынша клиникалық қорытынды жасауға болмайды.") },
  { moduleId: 3, profile: l("Студент, 20 лет, участник демонстрации", "Student, 20, in a demonstration", "20 жастағы студент, көрсетілім қатысушысы"), opening: l("После краткого локального раздражения нервной ткани ответ зависит от состояния окружающих клеток.", "After brief local stimulation of neural tissue, the response depends on the state of surrounding cells.", "Жүйке тінін қысқа жергілікті тітіркендіргеннен кейін жауап айналадағы жасушалардың күйіне тәуелді."), exam: l("При нарушении ионного и метаболического окружения нейрональная активность становится менее устойчивой.", "When ionic and metabolic support is disturbed, neuronal activity becomes less stable.", "Иондық және метаболикалық орта бұзылғанда нейрондық белсенділік тұрақсызданады."), investigation: l("Сравнивают нейрональный ответ при неизменной и изменённой поддержке нейроглии.", "Neuronal responses are compared with stable versus altered glial support.", "Нейрон жауабы нейроглия қолдауы тұрақты және өзгерген жағдайда салыстырылады."), conclusion: l("Нейрон функционирует в микросреде, которую совместно поддерживают разные типы глии.", "A neuron functions within a microenvironment jointly maintained by several glial cell types.", "Нейрон әртүрлі глия жасушалары бірге сақтайтын микроортада қызмет етеді.") },
  { moduleId: 4, profile: l("Доброволец, 22 года, учебная электрофизиология", "Volunteer, 22, teaching electrophysiology", "22 жастағы ерікті, оқу электрофизиологиясы"), opening: l("При постепенном усилении стимула ответ появляется только после достижения порога.", "As stimulus strength increases, a response appears only after threshold is reached.", "Тітіркендіргіш күшейгенде жауап тек табалдырыққа жеткеннен кейін пайда болады."), exam: l("Подпороговые воздействия не вызывают полноценного потенциала действия; надпороговый стимул вызывает стереотипный ответ.", "Subthreshold stimuli do not evoke a full action potential; a suprathreshold stimulus evokes a stereotyped response.", "Табалдырықтан төмен әсер толық әрекет потенциалын тудырмайды; табалдырықтан жоғары стимул стереотипті жауап туғызады."), investigation: l("Сопоставляют мембранный потенциал, порог и изменение проводимости ионных каналов.", "Membrane potential, threshold, and ion-channel conductance changes are compared.", "Мембраналық потенциал, табалдырық және иондық арналар өткізгіштігінің өзгеруі салыстырылады."), conclusion: l("Возбудимость определяется мембранными градиентами и динамикой потенциалзависимых каналов.", "Excitability depends on membrane gradients and voltage-gated channel dynamics.", "Қозғыштық мембраналық градиенттер мен потенциалға тәуелді арналар динамикасына байланысты.") },
  { moduleId: 5, profile: l("Доброволец, 25 лет, нервно-мышечная демонстрация", "Volunteer, 25, neuromuscular demonstration", "25 жастағы ерікті, жүйке-бұлшықет көрсетілімі"), opening: l("Нервный импульс зарегистрирован, но мышечный ответ уменьшается при нарушении высвобождения медиатора.", "The nerve impulse is recorded, but the muscle response falls when transmitter release is impaired.", "Жүйке импульсі тіркеледі, бірақ медиатор бөлінуі бұзылғанда бұлшықет жауабы төмендейді."), exam: l("Повторная стимуляция выявляет изменение эффективности передачи при сохранённом проведении по нерву.", "Repeated stimulation reveals altered transmission efficiency despite preserved nerve conduction.", "Қайталап тітіркендіру жүйке өткізгіштігі сақталғанымен, беріліс тиімділігінің өзгеруін көрсетеді."), investigation: l("Оценивают пресинаптический вход Ca²⁺, выделение медиатора и постсинаптический ответ.", "Presynaptic Ca²⁺ entry, transmitter release, and the postsynaptic response are assessed.", "Пресинапстық Ca²⁺ кіруі, медиатор бөлінуі және постсинапстық жауап бағаланады."), conclusion: l("Химическая передача требует согласованной работы пресинаптических и постсинаптических механизмов.", "Chemical transmission requires coordinated presynaptic and postsynaptic mechanisms.", "Химиялық берілу пресинапстық және постсинапстық тетіктердің үйлесімді жұмысын қажет етеді.") },
  { moduleId: 6, profile: l("Студент, 21 год, модель нейрональной интеграции", "Student, 21, neuronal-integration model", "21 жастағы студент, нейрондық интеграция моделі"), opening: l("Одинаковый возбуждающий вход иногда вызывает разряд, а иногда нет.", "The same excitatory input sometimes evokes a spike and sometimes does not.", "Бірдей қоздырушы кіріс кейде разряд тудырады, кейде тудырмайды."), exam: l("Результат меняется в зависимости от одновременного тормозного входа и временного интервала между сигналами.", "The result changes with concurrent inhibitory input and the timing between signals.", "Нәтиже қатар жүретін тежеуші кіріске және сигналдар арасындағы уақытқа байланысты өзгереді."), investigation: l("Сравнивают пространственную и временную суммацию ВПСП и ТПСП у порога.", "Spatial and temporal summation of EPSPs and IPSPs near threshold are compared.", "Табалдырық маңындағы ҚПСП мен ТПСП-ның кеңістіктік және уақыттық суммациясы салыстырылады."), conclusion: l("Выход нейрона определяется интеграцией множества входов, а не одним сигналом.", "Neuronal output reflects integration of multiple inputs rather than a single signal.", "Нейрон шығысы бір сигналмен емес, көптеген кірістердің интеграциясымен анықталады.") },
  { moduleId: 7, profile: l("Доброволец, 23 года, исследование рефлекса", "Volunteer, 23, reflex examination", "23 жастағы ерікті, рефлексті зерттеу"), opening: l("После сухожильного удара возникает краткий разгибательный ответ.", "A tendon tap produces a brief extension response.", "Сіңірді соққаннан кейін қысқа жазылу жауабы пайда болады."), exam: l("Ответ зависит от афферентного входа, сегментарной сети и активности мотонейронов.", "The response depends on afferent input, the segmental network, and motor-neuron activity.", "Жауап афференттік кіріске, сегменттік желіге және мотонейрон белсенділігіне тәуелді."), investigation: l("Сравнивают латентность, симметрию и изменение ответа при отвлекающем манёвре.", "Latency, symmetry, and response change during reinforcement are compared.", "Латенттілік, симметрия және күшейту маневрі кезіндегі жауап өзгерісі салыстырылады."), conclusion: l("Рефлекс — результат работы цепи и её модуляции, а не изолированного центра.", "A reflex is the output of a circuit and its modulation, not an isolated center.", "Рефлекс оқшау орталық емес, тізбек пен оның модуляциясының нәтижесі.") },
  { moduleId: 8, profile: l("Пациент учебного случая, 36 лет", "Teaching-case patient, 36", "36 жастағы оқу жағдайының пациенті"), opening: l("После ограниченного поражения спинного мозга изменились разные виды чувствительности ниже уровня очага.", "After a focal spinal lesion, different sensory modalities changed below the lesion.", "Жұлынның шектелген зақымынан кейін ошақтан төмен әртүрлі сезім түрлері өзгерді."), exam: l("Тонкое осязание и боль нарушены по-разному из-за различий хода и перекрёста путей.", "Fine touch and pain are affected differently because their pathways ascend and cross differently.", "Нәзік жанасу мен ауырсыну жолдардың өтуі және айқасуы әртүрлі болғандықтан бөлек бұзылған."), investigation: l("Картируют модальность, сторону и уровень дефицита и сопоставляют их с местом перекрёста.", "Modality, side, and level of deficit are mapped against the site of decussation.", "Тапшылықтың модальдігі, жағы және деңгейі айқасу орнымен салыстырылады."), conclusion: l("Локализация требует проследить путь сигнала и место его перекрёста.", "Localization requires tracing the signal pathway and its decussation.", "Локализация үшін сигнал жолын және оның айқасу орнын қадағалау керек.") },
  { moduleId: 9, profile: l("Пациент учебного случая, 31 год", "Teaching-case patient, 31", "31 жастағы оқу жағдайының пациенті"), opening: l("Растяжение мышцы вызывает выраженное сокращение агониста.", "Muscle stretch evokes a marked agonist contraction.", "Бұлшықет созылуы агонистің айқын жиырылуын туғызады."), exam: l("Одновременно активность антагониста уменьшается при сохранной реципрокной организации.", "Antagonist activity decreases concurrently when reciprocal organization is intact.", "Реципрокты ұйымдасу сақталғанда антагонист белсенділігі қатар төмендейді."), investigation: l("Оценивают Ia-афферент, мотонейронный пул и тормозный интернейрон.", "The Ia afferent, motor-neuron pool, and inhibitory interneuron are assessed.", "Ia-афферент, мотонейрон пулы және тежеуші интернейрон бағаланады."), conclusion: l("Спинальная регуляция сочетает возбуждение агониста и торможение антагониста.", "Spinal regulation combines agonist excitation with antagonist inhibition.", "Жұлындық реттелу агонист қозуын антагонист тежелуімен біріктіреді.") },
  { moduleId: 10, profile: l("Пациент учебного случая, 47 лет", "Teaching-case patient, 47", "47 жастағы оқу жағдайының пациенті"), opening: l("Уровень бодрствования колеблется, хотя первичные сенсорные реакции частично сохранены.", "Arousal fluctuates although primary sensory responses are partly preserved.", "Бастапқы сенсорлық жауаптар жартылай сақталғанымен, сергектік деңгейі ауытқиды."), exam: l("Реакция на комплексные стимулы зависит от восходящего активирующего влияния и состояния распределённых сетей.", "Responses to complex stimuli depend on ascending activating influence and distributed network state.", "Күрделі стимулдарға жауап жоғарылаушы белсендіруші ықпалға және таралған желілер күйіне тәуелді."), investigation: l("Сопоставляют стволовые рефлексы, дыхание, двигательные реакции и корковую активность.", "Brainstem reflexes, breathing, motor responses, and cortical activity are compared.", "Ми бағаны рефлекстері, тыныс, қозғалыс жауаптары және қыртыстық белсенділік салыстырылады."), conclusion: l("Стволовые системы поддерживают жизненно важные функции и участвуют в регуляции бодрствования вместе с другими сетями.", "Brainstem systems support vital functions and help regulate arousal together with other networks.", "Ми бағаны жүйелері өмірлік қызметтерді қолдап, басқа желілермен бірге сергектікті реттеуге қатысады.") },
  { moduleId: 11, profile: l("Пациент учебного случая, 39 лет", "Teaching-case patient, 39", "39 жастағы оқу жағдайының пациенті"), opening: l("Сила отдельного движения сохранена, но последовательность сложного действия нарушена.", "Strength for a single movement is preserved, but sequencing of a complex action is impaired.", "Жеке қимыл күші сақталған, бірақ күрделі әрекет реттілігі бұзылған."), exam: l("Простая команда выполняется лучше, чем целенаправленная серия движений.", "A simple command is performed better than a goal-directed movement sequence.", "Қарапайым бұйрық мақсатты қимылдар тізбегіне қарағанда жақсы орындалады."), investigation: l("Раздельно оценивают силу, планирование, запуск, коррекцию и сенсорную обратную связь.", "Strength, planning, initiation, correction, and sensory feedback are assessed separately.", "Күш, жоспарлау, бастау, түзету және сенсорлық кері байланыс бөлек бағаланады."), conclusion: l("Моторный контроль распределён между несколькими контурами и не сводится к мышечной силе.", "Motor control is distributed across several circuits and cannot be reduced to muscle strength.", "Қозғалысты басқару бірнеше контурға таралған және бұлшықет күшімен ғана шектелмейді.") },
  { moduleId: 12, profile: l("Пациент учебного случая, 58 лет", "Teaching-case patient, 58", "58 жастағы оқу жағдайының пациенті"), opening: l("Движения стали замедленными, начало шага требует больше времени.", "Movements have slowed, and initiating a step takes longer.", "Қимылдар баяулаған, қадамды бастауға көбірек уақыт керек."), exam: l("Выявляются брадикинезия и трудность автоматического запуска при относительной сохранности чувствительности.", "Bradykinesia and impaired automatic initiation are found with relative sensory preservation.", "Сезімталдық салыстырмалы сақталып, брадикинезия және автоматты бастаудың қиындауы анықталады."), investigation: l("Сопоставляют прямой и непрямой пути, дофаминергическую модуляцию и таламо-кортикальный выход.", "Direct and indirect pathways, dopaminergic modulation, and thalamocortical output are compared.", "Тікелей және жанама жолдар, дофаминдік модуляция және таламо-қыртыстық шығыс салыстырылады."), conclusion: l("Базальные ганглии участвуют в выборе и масштабировании действия через взаимодействующие контуры.", "The basal ganglia contribute to action selection and scaling through interacting circuits.", "Базальды ганглийлер өзара әрекеттесетін контурлар арқылы әрекетті таңдауға және мөлшерлеуге қатысады.") },
  { moduleId: 13, profile: l("Пациент учебного случая, 44 года", "Teaching-case patient, 44", "44 жастағы оқу жағдайының пациенті"), opening: l("При достижении цели рука отклоняется и затем делает несколько коррекций.", "When reaching for a target, the hand deviates and then makes several corrections.", "Нысанаға қол созғанда қол ауытқып, кейін бірнеше түзету жасайды."), exam: l("Сила достаточна, но точность, темп и согласование движений нарушены.", "Strength is adequate, but movement accuracy, timing, and coordination are impaired.", "Күш жеткілікті, бірақ қимыл дәлдігі, ырғағы және үйлесімі бұзылған."), investigation: l("Сравнивают намерение движения, сенсорную обратную связь и ошибку исполнения.", "Movement intention, sensory feedback, and execution error are compared.", "Қимыл ниеті, сенсорлық кері байланыс және орындау қатесі салыстырылады."), conclusion: l("Мозжечок участвует в прогнозировании и коррекции ошибки, а не создаёт движение изолированно.", "The cerebellum contributes to prediction and error correction rather than generating movement in isolation.", "Мишық қимылды жеке тудырмай, қатені болжауға және түзетуге қатысады.") },
  { moduleId: 14, profile: l("Пациент учебного случая, 50 лет", "Teaching-case patient, 50", "50 жастағы оқу жағдайының пациенті"), opening: l("Сенсорный сигнал достигает коры нестабильно и зависит от состояния внимания.", "A sensory signal reaches cortex inconsistently and depends on attentional state.", "Сенсорлық сигнал қыртысқа тұрақсыз жетіп, зейін күйіне тәуелді болады."), exam: l("Первичный вход сохранён, но его передача и корковая обработка меняются с состоянием сети.", "Primary input is preserved, but relay and cortical processing vary with network state.", "Бастапқы кіріс сақталған, бірақ оның берілуі мен қыртыстық өңделуі желі күйіне қарай өзгереді."), investigation: l("Оценивают релейные ядра, ретикулоталамическое влияние и кортико-таламическую обратную связь.", "Relay nuclei, reticulothalamic influence, and corticothalamic feedback are assessed.", "Релейлік ядролар, ретикулоталамустық ықпал және қыртыс-таламустық кері байланыс бағаланады."), conclusion: l("Таламус работает как часть динамических таламо-кортикальных контуров, а не пассивный переключатель.", "The thalamus operates within dynamic thalamocortical circuits rather than as a passive switch.", "Таламус пассивті ауыстырғыш емес, динамикалық таламо-қыртыстық контурлардың бөлігі ретінде жұмыс істейді.") },
  { moduleId: 15, profile: l("Доброволец, 28 лет, модель водного баланса", "Volunteer, 28, water-balance model", "28 жастағы ерікті, су теңгерімі моделі"), opening: l("После ограничения воды усилились жажда и концентрация мочи.", "After water restriction, thirst and urine concentration increased.", "Суды шектегеннен кейін шөлдеу және зәрдің қоюлануы артты."), exam: l("Изменение внутренней среды сопровождается сенсорными, вегетативными и эндокринными ответами.", "The internal-state change is accompanied by sensory, autonomic, and endocrine responses.", "Ішкі орта өзгерісі сенсорлық, вегетативтік және эндокриндік жауаптармен қатар жүреді."), investigation: l("Сопоставляют осмолярность, объём, жажду, вазопрессин и изменение водного выведения.", "Osmolality, volume, thirst, vasopressin, and water excretion are compared.", "Осмолярлық, көлем, шөлдеу, вазопрессин және судың шығарылуы салыстырылады."), conclusion: l("Гипоталамические сети координируют взаимосвязанные нервные, эндокринные и поведенческие ответы с обратной связью.", "Hypothalamic networks coordinate interacting neural, endocrine, and behavioral responses with feedback.", "Гипоталамустық желілер кері байланысы бар жүйкелік, эндокриндік және мінез-құлықтық жауаптарды үйлестіреді.") },
  { moduleId: 16, profile: l("Пациент учебного случая, 33 года", "Teaching-case patient, 33", "33 жастағы оқу жағдайының пациенті"), opening: l("Эмоционально значимый стимул меняет внимание, вегетативную реакцию и запоминание.", "An emotionally salient stimulus changes attention, autonomic response, and memory.", "Эмоциялық маңызды стимул зейінді, вегетативтік жауапты және есте сақтауды өзгертеді."), exam: l("Реакция зависит от контекста и взаимодействия нескольких лимбических и корковых сетей.", "The response depends on context and interaction among several limbic and cortical networks.", "Жауап контекстке және бірнеше лимбиялық әрі қыртыстық желілердің әрекеттесуіне тәуелді."), investigation: l("Раздельно оценивают эмоциональную значимость, контекст, мотивацию, память и автономный ответ.", "Emotional salience, context, motivation, memory, and autonomic response are assessed separately.", "Эмоциялық маңыз, контекст, мотивация, жад және автономдық жауап бөлек бағаланады."), conclusion: l("Лимбические функции возникают в распределённых контурах и не принадлежат одной структуре.", "Limbic functions emerge from distributed circuits rather than belonging to one structure.", "Лимбиялық қызметтер бір құрылымға тиесілі емес, таралған контурларда қалыптасады.") },
  { moduleId: 17, profile: l("Доброволец, 26 лет, обучение сигналу безопасности", "Volunteer, 26, safety-learning task", "26 жастағы ерікті, қауіпсіздік сигналын үйрену тапсырмасы"), opening: l("Ранее нейтральный сигнал вызывает выраженную реакцию ожидания угрозы.", "A previously neutral cue evokes a marked threat-expectancy response.", "Бұрын бейтарап белгі қауіп күту реакциясын туғызады."), exam: l("При повторении сигнала без неблагоприятного события реакция постепенно уменьшается, но может возвращаться в другом контексте.", "Repeated cue presentation without an adverse event gradually reduces the response, but it may return in another context.", "Белгіні жағымсыз оқиғасыз қайталау жауапты біртіндеп азайтады, бірақ басқа контексте ол қайта оралуы мүмкін."), investigation: l("Сравнивают приобретение, угасание, контекст и участие префронтально-гиппокампальных сетей.", "Acquisition, extinction, context, and prefrontal-hippocampal network contributions are compared.", "Игеру, сөну, контекст және префронталды-гиппокамптық желілер үлесі салыстырылады."), conclusion: l("Миндалина участвует в обучении эмоциональной значимости вместе с другими сетями.", "The amygdala contributes to learning emotional significance together with other networks.", "Амигдала басқа желілермен бірге эмоциялық маңыздылықты үйренуге қатысады.") },
  { moduleId: 18, profile: l("Пациент учебного случая, 46 лет", "Teaching-case patient, 46", "46 жастағы оқу жағдайының пациенті"), opening: l("После небольшого левополушарного коркового повреждения пациент стал затрудняться при назывании знакомых предметов, хотя понимает обращённую речь и самостоятельно выполняет привычные действия.", "After a small left-hemisphere cortical injury, the patient has difficulty naming familiar objects despite understanding spoken language and independently performing familiar actions.", "Сол жақ ми сыңары қыртысының шағын зақымынан кейін пациент таныс заттарды атауда қиналады, бірақ айтылған сөзді түсінеді және үйреншікті әрекеттерді өздігінен орындайды."), exam: l("При назывании десяти предметов допущено семь ошибок; простые движения правой рукой, различение прикосновения и узнавание самих предметов сохранены.", "Seven errors occur when naming ten objects; simple right-hand movements, touch discrimination, and recognition of the objects themselves are preserved.", "Он затты атағанда жеті қате жіберілді; оң қолдың қарапайым қимылдары, жанасуды ажырату және заттардың өзін тану сақталған."), investigation: l("При предъявлении смысловой подсказки правильно названы шесть из семи ранее пропущенных предметов; повторение отдельных слов и выполнение устных инструкций остаются сохранными.", "With a semantic cue, six of the seven previously missed objects are named correctly; single-word repetition and following spoken commands remain intact.", "Мағыналық ишара берілгенде бұрын аталмаған жеті заттың алтауы дұрыс аталды; жеке сөздерді қайталау және ауызша нұсқауды орындау сақталған."), conclusion: l("Сочетание избирательного нарушения называния с сохранными движением, чувствительностью и пониманием указывает на вклад специализированного участка в распределённую языковую сеть, а не на утрату всей функции одним изолированным центром.", "Selective naming impairment with preserved movement, sensation, and comprehension indicates the contribution of a specialized region within a distributed language network rather than loss of the whole function from one isolated center.", "Қозғалыс, сезімталдық және түсіну сақталып, атаудың таңдамалы бұзылуы маманданған аймақтың таралған тілдік желіге қосатын үлесін көрсетеді; бұл бүкіл қызметтің бір оқшау орталықтан жоғалуын білдірмейді.") },
  { moduleId: 19, profile: l("Пациент учебного случая, 37 лет", "Teaching-case patient, 37", "37 жастағы оқу жағдайының пациенті"), opening: l("Лёгкое касание распознаётся, но локализация и различение двух точек ухудшены.", "Light touch is detected, but localization and two-point discrimination are impaired.", "Жеңіл жанасу сезіледі, бірақ оны локализациялау және екі нүктені ажырату нашарлаған."), exam: l("Разные соматосенсорные модальности и размеры рецептивных полей дают неодинаковый результат.", "Different somatosensory modalities and receptive-field sizes yield different results.", "Әртүрлі соматосенсорлық модальдіктер мен рецептивтік өріс өлшемдері әртүрлі нәтиже береді."), investigation: l("Картируют прикосновение, вибрацию, проприоцепцию, температуру и ноцицепцию раздельно.", "Touch, vibration, proprioception, temperature, and nociception are mapped separately.", "Жанасу, діріл, проприоцепция, температура және ноцицепция бөлек картаға түсіріледі."), conclusion: l("Ощущение зависит от рецептора, пути и центральной обработки; боль не тождественна ноцицепции.", "Sensation depends on receptor, pathway, and central processing; pain is not identical to nociception.", "Сезім рецепторға, жолға және орталық өңдеуге тәуелді; ауырсыну ноцицепциямен бірдей емес.") },
  { moduleId: 20, profile: l("Пациент учебного случая, 41 год", "Teaching-case patient, 41", "41 жастағы оқу жағдайының пациенті"), opening: l("Часть поля зрения выпадает, хотя острота центрального зрения относительно сохранена.", "Part of the visual field is missing although central visual acuity is relatively preserved.", "Орталық көру өткірлігі салыстырмалы сақталғанымен, көру өрісінің бір бөлігі түскен."), exam: l("Распределение дефекта помогает отличить поражение сетчатки, зрительного нерва, хиазмы и ретрохиазмальных путей.", "The defect pattern helps distinguish retinal, optic-nerve, chiasmal, and retrochiasmal lesions.", "Ақау үлгісі торқабық, көру жүйкесі, хиазма және хиазмадан кейінгі жол зақымдарын ажыратуға көмектеседі."), investigation: l("Сопоставляют поля зрения, зрачковые реакции, остроту, цветоощущение и глазное дно.", "Visual fields, pupillary responses, acuity, color vision, and fundus findings are compared.", "Көру өрістері, қарашық жауаптары, өткірлік, түсті көру және көз түбі салыстырылады."), conclusion: l("Локализация зрительного нарушения требует связать характер дефекта с анатомией пути.", "Visual localization requires linking the defect pattern to pathway anatomy.", "Көру бұзылысын локализациялау үшін ақау сипатын жол анатомиясымен байланыстыру керек.") },
  { moduleId: 21, profile: l("Пациент учебного случая, 29 лет", "Teaching-case patient, 29", "29 жастағы оқу жағдайының пациенті"), opening: l("После изменения одного сенсорного входа равновесие ухудшилось сильнее в темноте.", "After one sensory input changed, balance worsened more in darkness.", "Бір сенсорлық кіріс өзгергеннен кейін тепе-теңдік қараңғыда көбірек нашарлады."), exam: l("Зрительная компенсация помогает при открытых глазах, а вестибулярные и проприоцептивные сигналы требуют отдельной проверки.", "Visual compensation helps with eyes open, while vestibular and proprioceptive signals require separate testing.", "Көз ашық кезде көру компенсациясы көмектеседі, ал вестибулярлық және проприоцептивтік сигналдарды бөлек тексеру керек."), investigation: l("Сравнивают воздушную и костную проводимость, вестибулярные пробы и вклад зрения и проприоцепции.", "Air and bone conduction, vestibular tests, and visual and proprioceptive contributions are compared.", "Ауа және сүйек өткізгіштігі, вестибулярлық сынамалар, көру мен проприоцепция үлесі салыстырылады."), conclusion: l("Специальные сенсорные системы используют разные рецепторы, но все преобразуют стимул в нервный сигнал.", "Special senses use different receptors, but all transduce stimuli into neural signals.", "Арнайы сезім жүйелері әртүрлі рецепторларды қолданады, бірақ бәрі стимулды жүйкелік сигналға түрлендіреді.") },
  { moduleId: 22, profile: l("Доброволец, 34 года, автономная проба", "Volunteer, 34, autonomic test", "34 жастағы ерікті, автономдық сынама"), opening: l("При вставании кратковременно меняются давление и частота сердечных сокращений.", "On standing, blood pressure and heart rate change briefly.", "Орнынан тұрғанда қан қысымы мен жүрек жиілігі қысқа уақытқа өзгереді."), exam: l("Ответ включает сенсорный вход, центральную интеграцию и симпатические и парасимпатические эффекты.", "The response includes sensory input, central integration, and sympathetic and parasympathetic effects.", "Жауап сенсорлық кірісті, орталық интеграцияны және симпатикалық әрі парасимпатикалық әсерлерді қамтиды."), investigation: l("Сопоставляют давление, пульс, время ответа и влияние на разные органы-мишени.", "Pressure, pulse, response timing, and effects on different target organs are compared.", "Қысым, пульс, жауап уақыты және әртүрлі нысана-мүшелерге әсері салыстырылады."), conclusion: l("Автономная регуляция использует многоуровневые нервные контуры; энтеральные сети также обладают собственной регуляцией.", "Autonomic regulation uses multilevel neural circuits; enteric networks also have intrinsic regulatory capacity.", "Вегетативтік реттелу көпдеңгейлі жүйкелік контурларды қолданады; энтеральдық желілердің де өзіндік реттелуі бар.") },
  { moduleId: 23, profile: l("Студент, 20 лет, учебная задача на память", "Student, 20, memory task", "20 жастағы студент, жад тапсырмасы"), opening: l("Список слов воспроизводится сразу, но часть материала теряется после интерференции.", "A word list is recalled immediately, but some material is lost after interference.", "Сөздер тізімі бірден еске түседі, бірақ интерференциядан кейін материалдың бір бөлігі жоғалады."), exam: l("Подсказка улучшает воспроизведение, а узнавание оказывается лучше свободного припоминания.", "A cue improves retrieval, and recognition is better than free recall.", "Ишара еске түсіруді жақсартады, ал тану еркін еске түсіруден жақсы."), investigation: l("Раздельно проверяют кодирование, удержание, извлечение, внимание и влияние интерференции.", "Encoding, retention, retrieval, attention, and interference are tested separately.", "Кодтау, сақтау, қайта шығару, зейін және интерференция ықпалы бөлек тексеріледі."), conclusion: l("Результат памяти отражает несколько процессов и распределённых систем, а не единый склад информации.", "Memory performance reflects several processes and distributed systems, not a single storage site.", "Жад нәтижесі бір ақпарат қоймасын емес, бірнеше үдеріс пен таралған жүйелерді көрсетеді.") },
  { moduleId: 24, profile: l("Доброволец, 27 лет, дневник сна", "Volunteer, 27, sleep diary", "27 жастағы ерікті, ұйқы күнделігі"), opening: l("После нескольких поздних засыпаний утром выражена сонливость, а в выходной время сна смещается.", "After several late bedtimes, morning sleepiness is marked and sleep timing shifts on the weekend.", "Бірнеше кеш ұйықтаудан кейін таңертең ұйқышылдық айқын, демалыста ұйқы уақыты ығысады."), exam: l("Картина зависит и от накопленного давления сна, и от циркадной фазы.", "The pattern depends on both accumulated sleep pressure and circadian phase.", "Көрініс жиналған ұйқы қысымына да, циркадтық фазаға да тәуелді."), investigation: l("Сопоставляют дневник сна, освещённость, время активности и стадии сна; один показатель недостаточен.", "Sleep diary, light exposure, activity timing, and sleep stages are compared; one measure is insufficient.", "Ұйқы күнделігі, жарық әсері, белсенділік уақыты және ұйқы сатылары салыстырылады; бір көрсеткіш жеткіліксіз."), conclusion: l("Сон регулируется взаимодействием гомеостатических, циркадных и нейрогуморальных процессов.", "Sleep is regulated by interacting homeostatic, circadian, and neurohumoral processes.", "Ұйқы гомеостатикалық, циркадтық және нейрогуморальдық үдерістердің өзара әрекетімен реттеледі.") },
  { moduleId: 25, profile: l("Пациент учебного случая, 52 года, этап восстановления", "Teaching-case patient, 52, rehabilitation phase", "52 жастағы оқу жағдайының пациенті, қалпына келу кезеңі"), opening: l("Повторная тренировка улучшает выполнение знакомой задачи, но перенос на новую задачу неполон.", "Repeated training improves a practiced task, but transfer to a new task is incomplete.", "Қайталап жаттығу таныс тапсырманы жақсартады, бірақ жаңа тапсырмаға көшіру толық емес."), exam: l("Динамика зависит от дозы практики, обратной связи, сложности и исходного состояния сети.", "Change depends on practice dose, feedback, task difficulty, and the network's baseline state.", "Өзгеріс жаттығу мөлшеріне, кері байланысқа, тапсырма күрделілігіне және желінің бастапқы күйіне тәуелді."), investigation: l("Сравнивают исходный уровень, кривую обучения, удержание результата и перенос.", "Baseline, learning curve, retention, and transfer are compared.", "Бастапқы деңгей, үйрену қисығы, нәтижені сақтау және көшіру салыстырылады."), conclusion: l("Нейропластичность зависит от опыта и контекста; улучшение одной задачи не доказывает общее восстановление.", "Neuroplasticity is experience- and context-dependent; improvement on one task does not prove general recovery.", "Нейропластикалылық тәжірибе мен контекстке тәуелді; бір тапсырманың жақсаруы жалпы қалпына келуді дәлелдемейді.") },
];

/*
 * Six decisions are authored for every case.  They deliberately live in data
 * (rather than in the React component) so a case can be reviewed as a coherent
 * physiological investigation.  Alternatives at a stage are other plausible
 * decisions from the same case, not generic "right/wrong" placeholders.
 */
const decisions = (...items: Localized[]) => items;
const caseDecisions: Record<number, Localized[]> = {
  1: decisions(
    l("Уточнить ночное усиление и распределение онемения по пальцам", "Clarify nocturnal worsening and the sensory distribution across digits", "Түнгі күшеюді және саусақтардағы ұюдың таралуын нақтылау"),
    l("Сравнить чувствительность I–III и V пальцев и силу тенара", "Compare sensation in digits I–III versus V and test thenar strength", "I–III және V саусақ сезімталдығын және тенар күшін салыстыру"),
    l("Проверить локализацию срединного нерва на уровне запястья", "Test median-nerve localization at the wrist", "Ортаңғы жүйкенің білек деңгейіндегі локализациясын тексеру"),
    l("Сравнить проводимость срединного и локтевого нервов через запястье", "Compare median and ulnar conduction across the wrist", "Білек арқылы ортаңғы және шынтақ жүйкелерінің өткізгіштігін салыстыру"),
    l("Связать распределение дефицита с замедлением проводимости", "Link the deficit distribution to slowed conduction", "Тапшылықтың таралуын өткізгіштіктің баяулауымен байланыстыру"),
    l("Объяснить компрессионную демиелинизацию без превращения случая в диагноз", "Explain compressive demyelination without treating the case as a diagnosis", "Жағдайды диагнозға айналдырмай, компрессиялық демиелинизацияны түсіндіру")),
  2: decisions(
    l("Выбрать чистые 10-секундные эпохи с закрытыми и открытыми глазами", "Select clean 10-second eyes-closed and eyes-open epochs", "Көз жұмылған және ашық таза 10 секундтық дәуірлерді таңдау"),
    l("Проверить затылочный альфа-ритм в референтном и биполярном монтажах", "Check occipital alpha in referential and bipolar montages", "Шүйделік альфа-ырғақты референттік және биполярлық монтаждарда тексеру"),
    l("Сопоставить фронтальную медленную волну с каналом движений глаз", "Compare the frontal slow wave with the eye-movement channel", "Маңдайлық баяу толқынды көз қозғалысы арнасымен салыстыру"),
    l("Повторить пробу открывания глаз после исключения мигания", "Repeat eye opening after excluding blink-contaminated epochs", "Жыпылықтауы бар дәуірлерді алып тастап, көз ашу сынамасын қайталау"),
    l("Оценить воспроизводимое подавление альфа, а не одну амплитуду", "Assess reproducible alpha attenuation rather than one amplitude value", "Бір амплитуданы емес, альфаның қайталанатын бәсеңдеуін бағалау"),
    l("Разделить реактивность ритма, артефакт и клиническую интерпретацию", "Separate rhythm reactivity, artifact, and clinical interpretation", "Ырғақ реактивтілігін, артефактты және клиникалық түсіндіруді ажырату")),
  3: decisions(
    l("Уточнить, меняется ли ответ при накоплении внеклеточного K⁺", "Determine whether the response changes as extracellular K⁺ accumulates", "Жасушадан тыс K⁺ жиналғанда жауап өзгеретінін анықтау"),
    l("Сравнить активность нейрона при сохранной и нарушенной глиальной поддержке", "Compare neuronal activity with intact versus impaired glial support", "Глия қолдауы сақталған және бұзылған кездегі нейрон белсенділігін салыстыру"),
    l("Связать нестабильность с ионным и метаболическим микроокружением", "Link instability to the ionic and metabolic microenvironment", "Тұрақсыздықты иондық және метаболикалық микроортамен байланыстыру"),
    l("Изменить глиальный захват K⁺ при одинаковой стимуляции", "Alter glial K⁺ uptake while holding stimulation constant", "Стимуляцияны өзгертпей, глиялық K⁺ қармауын өзгерту"),
    l("Отделить нейрональный дефект от изменения окружающих клеток", "Distinguish a neuronal defect from altered surrounding cells", "Нейрон ақауын қоршаған жасушалар өзгерісінен ажырату"),
    l("Объяснить совместную роль астроцитов, олигодендроцитов и микроглии", "Explain the complementary roles of astrocytes, oligodendrocytes, and microglia", "Астроциттер, олигодендроциттер және микроглияның бірлескен рөлін түсіндіру")),
  4: decisions(
    l("Записать исходный Vm −70 мВ и менять стимул малыми шагами", "Record baseline Vm at −70 mV and increase stimulus in small steps", "Бастапқы Vm −70 мВ жазып, стимулды шағын қадаммен арттыру"),
    l("Сравнить ответы при −58, −55 и −50 мВ", "Compare responses at −58, −55, and −50 mV", "−58, −55 және −50 мВ кезіндегі жауаптарды салыстыру"),
    l("Определить порог около −55 мВ и принцип «всё или ничего»", "Identify the approximately −55 mV threshold and all-or-none behavior", "Шамамен −55 мВ табалдырықты және «бәрі не ештеңе» қағидасын анықтау"),
    l("Повторить надпороговый стимул разной силы и сравнить высоту ПД", "Repeat suprathreshold stimuli of different strength and compare spike height", "Әртүрлі күшті табалдырықтан жоғары стимулдарда ӘП биіктігін салыстыру"),
    l("Связать восходящую фазу с Na⁺-, а реполяризацию с K⁺-проводимостью", "Link the upstroke to Na⁺ conductance and repolarization to K⁺ conductance", "Өрлеу фазасын Na⁺, реполяризацияны K⁺ өткізгіштігімен байланыстыру"),
    l("Объяснить, почему сила надпорогового стимула кодируется частотой, а не высотой ПД", "Explain why suprathreshold strength is encoded by firing rate rather than spike height", "Табалдырықтан жоғары күш неге ӘП биіктігімен емес, жиілікпен кодталатынын түсіндіру")),
  5: decisions(
    l("Подтвердить сохранность потенциала действия в двигательном аксоне", "Confirm preservation of the motor-axon action potential", "Қозғалтқыш аксондағы әрекет потенциалының сақталуын растау"),
    l("Сравнить концевой потенциал и мышечный ответ при повторной стимуляции", "Compare end-plate potential and muscle response during repetitive stimulation", "Қайталап стимуляцияда соңғы пластинка потенциалы мен бұлшықет жауабын салыстыру"),
    l("Проверить пресинаптический вход Ca²⁺ и квантовый выброс медиатора", "Test presynaptic Ca²⁺ entry and quantal transmitter release", "Пресинапстық Ca²⁺ кіруін және медиатордың кванттық бөлінуін тексеру"),
    l("Сопоставить эффект изменения Ca²⁺ с блокадой постсинаптических рецепторов", "Compare altered Ca²⁺ effects with postsynaptic receptor blockade", "Ca²⁺ өзгерісінің әсерін постсинапстық рецепторлар бөгелуімен салыстыру"),
    l("Локализовать снижение передачи пре- или постсинаптически", "Localize reduced transmission to the pre- or postsynaptic side", "Берілудің төмендеуін пре- немесе постсинапстық деңгейде локализациялау"),
    l("Объяснить последовательность ПД—Ca²⁺—экзоцитоз—рецептор—ответ", "Explain the AP–Ca²⁺–exocytosis–receptor–response sequence", "ӘП—Ca²⁺—экзоцитоз—рецептор—жауап тізбегін түсіндіру")),
  6: decisions(
    l("Зафиксировать интервалы возбуждающих и тормозных входов", "Record the timing of excitatory and inhibitory inputs", "Қоздырушы және тежеуші кірістердің аралықтарын тіркеу"),
    l("Сравнить одиночный ВПСП с серией ВПСП у порога", "Compare one EPSP with an EPSP train near threshold", "Бір ҚПСП-ны табалдырық маңындағы ҚПСП сериясымен салыстыру"),
    l("Различить временную и пространственную суммацию", "Distinguish temporal from spatial summation", "Уақыттық және кеңістіктік суммацияны ажырату"),
    l("Добавить ТПСП до и после возбуждающего входа", "Add an IPSP before versus after the excitatory input", "ТПСП-ны қоздырушы кірістен бұрын және кейін қосу"),
    l("Предсказать разряд по сумме входов в аксонном холмике", "Predict firing from the summed inputs at the axon initial segment", "Аксонның бастапқы сегментіндегі кірістер қосындысынан разрядты болжау"),
    l("Объяснить выход нейрона интеграцией, а не одним входом", "Explain neuronal output by integration rather than a single input", "Нейрон шығысын бір кіріспен емес, интеграциямен түсіндіру")),
  7: decisions(
    l("Измерить латентность коленного рефлекса справа и слева", "Measure patellar-reflex latency on both sides", "Тізе рефлексінің латенттілігін екі жақтан өлшеу"),
    l("Сравнить амплитуду, симметрию и эффект манёвра Ендрассика", "Compare amplitude, symmetry, and the Jendrassik effect", "Амплитуданы, симметрияны және Ендрассик маневрінің әсерін салыстыру"),
    l("Проверить афферент Ia, сегмент L2–L4 и эфферент мотонейрона", "Test the Ia afferent, L2–L4 segment, and motor efferent", "Ia-афферентті, L2–L4 сегментін және қозғалтқыш эфферентті тексеру"),
    l("Сопоставить сухожильный ответ с произвольной силой мышцы", "Compare the tendon response with voluntary muscle strength", "Сіңір жауабын ерікті бұлшықет күшімен салыстыру"),
    l("Локализовать асимметрию внутри всей рефлекторной дуги", "Localize asymmetry within the complete reflex arc", "Асимметрияны толық рефлекстік доға ішінде локализациялау"),
    l("Объяснить рефлекс как модулируемый контур, а не автономный центр", "Explain the reflex as a modulated circuit, not an autonomous center", "Рефлексті автономды орталық емес, модуляцияланатын контур ретінде түсіндіру")),
  8: decisions(
    l("Нанести на карту уровень и сторону выпадения каждой модальности", "Map the level and side of loss for each sensory modality", "Әр сезім модальдігінің жоғалу деңгейі мен жағын картаға түсіру"),
    l("Раздельно проверить вибрацию, тонкое осязание, боль и температуру", "Test vibration, fine touch, pain, and temperature separately", "Дірілді, нәзік жанасуды, ауырсынуды және температураны бөлек тексеру"),
    l("Учесть заднеканатиковый перекрёст в продолговатом мозге", "Account for dorsal-column crossing in the medulla", "Артқы баған жолының сопақша мида айқасуын ескеру"),
    l("Учесть сегментарный перекрёст спиноталамического пути", "Account for segmental crossing of the spinothalamic pathway", "Спиноталамустық жолдың сегменттік айқасуын ескеру"),
    l("Сопоставить уровень чувствительного дефицита с анатомией проводящих путей", "Relate the sensory-deficit level to the anatomy of the ascending pathways", "Сезімталдық тапшылығының деңгейін өрлеме жолдар анатомиясымен байланыстыру"),
    l("Назвать сторону и уровень очага с указанием ограничений", "State lesion side and level while acknowledging limits", "Ошақтың жағы мен деңгейін шектеулерімен бірге көрсету")),
  9: decisions(
    l("Измерить ответ на стандартизированное растяжение мышцы", "Measure the response to standardized muscle stretch", "Стандартталған бұлшықет созылуына жауапты өлшеу"),
    l("Одновременно записать активность агониста и антагониста", "Record agonist and antagonist activity simultaneously", "Агонист пен антагонист белсенділігін бір мезгілде жазу"),
    l("Выделить Ia-афферент, мотонейрон и тормозный интернейрон", "Identify the Ia afferent, motor neuron, and inhibitory interneuron", "Ia-афферентті, мотонейронды және тежеуші интернейронды ажырату"),
    l("Изменить растяжение при неизменном произвольном усилии", "Vary stretch while keeping voluntary effort constant", "Ерікті күшті өзгертпей, созылуды өзгерту"),
    l("Проверить реципрокное торможение антагониста", "Test reciprocal inhibition of the antagonist", "Антагонистің реципрокты тежелуін тексеру"),
    l("Объяснить координацию сегментарной сетью", "Explain coordination by the segmental network", "Үйлесуді сегменттік желі арқылы түсіндіру")),
  10: decisions(
    l("Проследить колебания бодрствования и дыхания во времени", "Track fluctuations in arousal and breathing over time", "Сергектік пен тыныс ауытқуын уақыт бойынша бақылау"),
    l("Проверить зрачковые, корнеальные и глоточные рефлексы", "Test pupillary, corneal, and gag reflexes", "Қарашық, қасаң қабық және жұтыну рефлекстерін тексеру"),
    l("Разделить первичную сенсорную проводимость и активацию коры", "Separate primary sensory conduction from cortical activation", "Бастапқы сенсорлық өткізуді қыртыс белсенуінен ажырату"),
    l("Сопоставить стволовые ответы с ЭЭГ и двигательными реакциями", "Compare brainstem responses with EEG and motor behavior", "Ми бағаны жауаптарын ЭЭГ және қозғалыс реакцияларымен салыстыру"),
    l("Оценить распределённую сеть бодрствования, а не одну точку", "Assess the distributed arousal network rather than one point", "Сергектіктің бір нүктесін емес, таралған желісін бағалау"),
    l("Объяснить совместную регуляцию жизненных функций и бодрствования", "Explain joint regulation of vital functions and arousal", "Өмірлік қызметтер мен сергектіктің бірлескен реттелуін түсіндіру")),
  11: decisions(
    l("Разделить силу одиночного движения и последовательность действия", "Separate single-movement strength from action sequencing", "Жеке қозғалыс күшін әрекет ретінен ажырату"),
    l("Сравнить самопроизвольное действие, подражание и действие по команде", "Compare spontaneous, imitated, and commanded actions", "Өздігінен, еліктеп және нұсқаумен орындалатын әрекеттерді салыстыру"),
    l("Проверить планирование, инициацию и сенсорную коррекцию", "Test planning, initiation, and sensory correction", "Жоспарлауды, бастауды және сенсорлық түзетуді тексеру"),
    l("Изменить сенсорную подсказку при одинаковой силовой задаче", "Vary sensory cueing while keeping force demand constant", "Күш талабы бірдей кезде сенсорлық ишараны өзгерту"),
    l("Связать ошибку последовательности с распределённым моторным контуром", "Link sequencing error to the distributed motor circuit", "Рет қатесін таралған қозғалтқыш контурмен байланыстыру"),
    l("Объяснить движение взаимодействием коры, подкорковых узлов и обратной связи", "Explain movement through cortex, subcortical loops, and feedback", "Қозғалысты қыртыс, қыртысасты ілмектер және кері байланыс арқылы түсіндіру")),
  12: decisions(
    l("Различить брадикинезию, слабость и нарушение координации", "Distinguish bradykinesia, weakness, and incoordination", "Брадикинезияны, әлсіздікті және үйлесімсіздікті ажырату"),
    l("Сравнить начало движения и выполнение уже начатого движения", "Compare movement initiation with execution after initiation", "Қозғалысты бастауды басталған қозғалысты орындаумен салыстыру"),
    l("Проследить прямой путь через D1 и непрямой путь через D2", "Trace the direct D1 and indirect D2 pathways", "D1 арқылы тікелей және D2 арқылы жанама жолды қадағалау"),
    l("Предсказать влияние дофамина на выход внутреннего сегмента", "Predict dopamine's effect on internal-segment output", "Дофаминнің ішкі сегмент шығысына әсерін болжау"),
    l("Связать усиленное торможение таламуса с гипокинезией", "Link excessive thalamic inhibition to hypokinesia", "Таламустың шамадан тыс тежелуін гипокинезиямен байланыстыру"),
    l("Объяснить выбор действия балансом прямого и непрямого путей", "Explain action selection through direct–indirect pathway balance", "Әрекет таңдауды тікелей және жанама жолдар теңгерімімен түсіндіру")),
  13: decisions(
    l("Сравнить точность, темп и траекторию целевого движения", "Compare accuracy, timing, and trajectory of a goal-directed movement", "Мақсатты қозғалыстың дәлдігін, уақытын және траекториясын салыстыру"),
    l("Проверить ошибку при открытых и закрытых глазах", "Test the error with eyes open and closed", "Қатені көз ашық және жұмық кезде тексеру"),
    l("Различить план команды и сенсорную ошибку исполнения", "Distinguish the motor command plan from sensory execution error", "Қозғалыс командасы жоспарын орындаудың сенсорлық қатесінен ажырату"),
    l("Повторить адаптационную пробу с предсказуемым смещением", "Repeat an adaptation task with a predictable perturbation", "Болжамды ығысумен бейімделу сынамасын қайталау"),
    l("Оценить уменьшение ошибки от попытки к попытке", "Assess trial-to-trial error reduction", "Әр әрекеттен кейін қатенің азаюын бағалау"),
    l("Объяснить мозжечковое сравнение намерения и результата", "Explain cerebellar comparison of intention and outcome", "Мишықтың ниет пен нәтижені салыстыруын түсіндіру")),
  14: decisions(
    l("Сопоставить стимул, уровень бодрствования и точность ответа", "Relate stimulus, arousal level, and response accuracy", "Стимулды, сергектік деңгейін және жауап дәлдігін салыстыру"),
    l("Сравнить специфический сенсорный ответ и неспецифическую активацию", "Compare specific sensory response with nonspecific activation", "Арнайы сенсорлық жауапты арнайы емес белсенумен салыстыру"),
    l("Проследить таламокортикальный и кортикоталамический потоки", "Trace thalamocortical and corticothalamic flow", "Таламокортикалық және кортикоталамикалық ағындарды қадағалау"),
    l("Изменить внимание при одинаковой интенсивности стимула", "Vary attention while holding stimulus intensity constant", "Стимул қарқындылығы бірдей кезде зейінді өзгерту"),
    l("Отделить релейную передачу от сетевой фильтрации", "Distinguish relay transmission from network filtering", "Релейлік берілісті желілік сүзгіден ажырату"),
    l("Объяснить таламус как узел распределённой петли", "Explain the thalamus as a node in a distributed loop", "Таламусты таралған ілмектің түйіні ретінде түсіндіру")),
  15: decisions(
    l("Зафиксировать исходные осмоляльность и диурез", "Record baseline osmolality and urine output", "Бастапқы осмолялдық пен диурезді тіркеу"),
    l("После водной депривации сравнить осмоляльность, жажду и АДГ", "After water deprivation compare osmolality, thirst, and ADH", "Су шектеуінен кейін осмолялдықты, шөлді және АДГ-ны салыстыру"),
    l("Разделить осмосенсорный вход и гипоталамическую интеграцию", "Separate osmosensory input from hypothalamic integration", "Осмосенсорлық кірісті гипоталамустық интеграциядан ажырату"),
    l("Сопоставить концентрацию мочи с изменением уровня АДГ", "Relate urine concentration to the change in ADH level", "Несеп концентрациясын АДГ деңгейінің өзгеруімен салыстыру"),
    l("Проверить возврат осмоляльности к диапазону после питья", "Test return of osmolality toward range after drinking", "Су ішкеннен кейін осмолялдықтың қалыпты ауқымға қайтуын тексеру"),
    l("Объяснить отрицательную обратную связь без единственного «центра»", "Explain negative feedback without invoking a single autonomous center", "Бір ғана автономды «орталықсыз» теріс кері байланысты түсіндіру")),
  16: decisions(
    l("Уточнить, какие контекстные признаки вызывают вегетативный ответ", "Identify which contextual cues evoke the autonomic response", "Қандай контекстік белгілер вегетативтік жауап туғызатынын нақтылау"),
    l("Сравнить узнавание события и эмоциональную оценку", "Compare event recognition with emotional appraisal", "Оқиғаны тануды эмоциялық бағалаумен салыстыру"),
    l("Проследить связи гиппокампа, миндалины, гипоталамуса и коры", "Trace hippocampal, amygdala, hypothalamic, and cortical links", "Гиппокамп, амигдала, гипоталамус және қыртыс байланыстарын қадағалау"),
    l("Изменить контекст при сохранении самого стимула", "Change context while preserving the stimulus itself", "Стимулдың өзін сақтап, контексті өзгерту"),
    l("Разделить память контекста и выражение эмоциональной реакции", "Separate contextual memory from expression of emotion", "Контекст жадын эмоциялық реакция көрінісінен ажырату"),
    l("Объяснить лимбические функции распределённой сетью", "Explain limbic functions as a distributed network", "Лимбиялық қызметтерді таралған желі арқылы түсіндіру")),
  17: decisions(
    l("Измерить реакцию на нейтральный и ранее связанный с угрозой стимул", "Measure responses to neutral and previously threat-associated cues", "Бейтарап және қауіппен байланыстырылған стимулдарға жауапты өлшеу"),
    l("Сравнить кожную проводимость, пульс и субъективную оценку", "Compare skin conductance, pulse, and subjective rating", "Тері өткізгіштігін, пульсті және субъективті бағалауды салыстыру"),
    l("Разделить быстрое обнаружение значимости и осознанную оценку", "Separate rapid salience detection from conscious appraisal", "Маңыздылықты жылдам анықтауды саналы бағалаудан ажырату"),
    l("Провести угасание без изменения исходного воспоминания", "Test extinction without assuming erasure of the original memory", "Бастапқы жад өшті деп санамай, сөнуді тексеру"),
    l("Проверить возврат реакции в новом контексте", "Test return of the response in a new context", "Жаңа контексте реакцияның қайта оралуын тексеру"),
    l("Объяснить роль миндалины в сети оценки значимости", "Explain the amygdala within a salience-evaluation network", "Амигдаланың маңыздылықты бағалау желісіндегі рөлін түсіндіру")),
  18: decisions(
    l("Сравнить называние предъявленного предмета с его узнаванием и выбором соответствующего рисунка", "Compare naming a presented object with recognizing it and selecting its matching picture", "Көрсетілген затты атауды оны танумен және сәйкес суретті таңдаумен салыстыру"),
    l("Проверить называние, повторение слов и понимание устной инструкции в отдельных сериях", "Test naming, word repetition, and comprehension of spoken commands in separate series", "Атауды, сөздерді қайталауды және ауызша нұсқауды түсінуді бөлек серияларда тексеру"),
    l("Связать семь ошибок называния при сохранном узнавании с доступом языковой сети к названию объекта", "Relate seven naming errors with preserved recognition to language-network access to the object's name", "Тану сақталған кездегі жеті атау қатесін тілдік желінің зат атауына қол жеткізуімен байланыстыру"),
    l("Сравнить свободное называние с называнием после смысловой и фонематической подсказок", "Compare uncued naming with naming after semantic and phonemic cues", "Еркін атауды мағыналық және фонемалық ишарадан кейінгі атаумен салыстыру"),
    l("Объединить сохранные движения, чувствительность и понимание с избирательным нарушением называния", "Integrate preserved movement, sensation, and comprehension with the selective naming impairment", "Сақталған қозғалысты, сезімталдықты және түсінуді атаудың таңдамалы бұзылуымен біріктіру"),
    l("Объяснить дефицит как нарушение одного звена распределённой языковой сети, а не потерю всей функции одним центром", "Explain the deficit as disruption of one component in a distributed language network rather than loss of the whole function from one center", "Тапшылықты бүкіл қызметтің бір орталықтан жоғалуы емес, таралған тілдік желінің бір буынының бұзылуы ретінде түсіндіру")),
  19: decisions(
    l("Картировать участок кожи и качество ощущения", "Map the skin region and sensory quality", "Тері аймағын және сезім сапасын картаға түсіру"),
    l("Сравнить лёгкое касание, давление, вибрацию и проприоцепцию", "Compare light touch, pressure, vibration, and proprioception", "Жеңіл жанасуды, қысымды, дірілді және проприоцепцияны салыстыру"),
    l("Проследить рецептор, афферент, путь и корковое представительство", "Trace receptor, afferent, pathway, and cortical representation", "Рецепторды, афферентті, жолды және қыртыстық өкілдікті қадағалау"),
    l("Изменить размер и частоту стимула для проверки рецептивного поля", "Vary stimulus size and frequency to test the receptive field", "Рецептивтік өрісті тексеру үшін стимул өлшемі мен жиілігін өзгерту"),
    l("Отделить периферическое кодирование от центральной интерпретации", "Separate peripheral encoding from central interpretation", "Шеткі кодтауды орталық түсіндіруден ажырату"),
    l("Объяснить ощущение последовательностью трансдукции и сетевой обработки", "Explain sensation through transduction and network processing", "Сезімді трансдукция және желілік өңдеу арқылы түсіндіру")),
  20: decisions(
    l("Нанести дефект каждого глаза на схему поля зрения", "Plot each eye's deficit on a visual-field chart", "Әр көздің ақауын көру өрісі сызбасына түсіру"),
    l("Сравнить поля обоих глаз и отметить, заканчивается ли выпадение у вертикальной линии через центр каждого поля", "Compare both eyes and mark whether the missing regions end at the vertical line through the center of each field", "Екі көздің өрісін салыстырып, көрінбейтін аймақ әр өрістің ортасындағы тік сызықта аяқталатынын белгілеу"),
    l("Проследить носовые волокна через хиазму, а височные — ипсилатерально", "Trace nasal fibers across the chiasm and temporal fibers ipsilaterally", "Мұрындық талшықтарды хиазма арқылы, самайлықтарды ипсилатералды қадағалау"),
    l("Сравнить зрачковую реакцию и поле зрения", "Compare pupillary responses with the visual-field pattern", "Қарашық реакциясын көру өрісі үлгісімен салыстыру"),
    l("Локализовать дефект относительно хиазмы по рисунку полей обоих глаз", "Localize the deficit relative to the chiasm from both visual-field patterns", "Екі көздің көру өрісі үлгісі бойынша ақауды хиазмаға қатысты локализациялау"),
    l("Объяснить дефект ретинотопической организацией пути", "Explain the deficit through retinotopic pathway organization", "Ақауды жолдың ретинотопиялық ұйымдасуымен түсіндіру")),
  21: decisions(
    l("Уточнить, ухудшается ли равновесие именно в темноте", "Determine whether balance worsens specifically in darkness", "Тепе-теңдік дәл қараңғыда нашарлайтынын анықтау"),
    l("Раздельно проверить слух, вестибулярный вход и проприоцепцию", "Test hearing, vestibular input, and proprioception separately", "Естуді, вестибулярлық кірісті және проприоцепцияны бөлек тексеру"),
    l("Сравнить воздушную и костную проводимость", "Compare air and bone conduction", "Ауа және сүйек өткізгіштігін салыстыру"),
    l("Изменить зрительный контроль в пробе равновесия", "Vary visual input during the balance task", "Тепе-теңдік сынамасында көру бақылауын өзгерту"),
    l("Определить, какой сенсорный канал компенсирует другой", "Identify which sensory channel compensates for another", "Қай сенсорлық арна басқасын өтейтінін анықтау"),
    l("Объяснить общую трансдукцию при различии рецепторов", "Explain shared transduction principles despite different receptors", "Рецепторлар әртүрлі болса да, ортақ трансдукция қағидаларын түсіндіру")),
  22: decisions(
    l("Записать исходные АД и ЧСС лёжа", "Record baseline supine BP and heart rate", "Жатқандағы бастапқы АҚ мен ЖЖЖ-ны тіркеу"),
    l("Сразу после вставания оценить изменения АД и ЧСС", "Assess BP and heart-rate changes immediately after standing", "Тұрғаннан кейін бірден АҚ мен ЖЖЖ өзгерістерін бағалау"),
    l("Связать растяжение барорецепторов с сигналом в ствол", "Link baroreceptor stretch to brainstem signaling", "Барорецептор созылуын ми бағанына сигналмен байланыстыру"),
    l("При повторных измерениях проверить восстановление АД", "Use repeated measurements to test BP recovery", "Қайталап өлшеу арқылы АҚ қалпына келуін тексеру"),
    l("Разделить симпатический сосудистый и вагусный сердечный эффекты", "Separate sympathetic vascular from vagal cardiac effects", "Симпатикалық тамырлық және вагустық жүрек әсерлерін ажырату"),
    l("Объяснить временную динамику барорефлекторной петлёй", "Explain the time course through the baroreflex loop", "Уақыттық динамиканы барорефлекстік ілмекпен түсіндіру")),
  23: decisions(
    l("Зафиксировать немедленное воспроизведение списка слов", "Record immediate recall of the word list", "Сөздер тізімін дереу еске түсіруді тіркеу"),
    l("После интерференции измерить свободное воспроизведение", "Measure free recall after interference", "Интерференциядан кейін еркін еске түсіруді өлшеу"),
    l("С подсказкой проверить изменение воспроизведения", "Test how cueing changes recall", "Ишараның еске түсіруге әсерін тексеру"),
    l("Сравнить узнавание со свободным воспроизведением", "Compare recognition with free recall", "Тануды еркін еске түсірумен салыстыру"),
    l("Разделить кодирование, хранение и извлечение", "Distinguish encoding, storage, and retrieval", "Кодтауды, сақтауды және қайта шығаруды ажырату"),
    l("Объяснить профиль взаимодействием памяти, внимания и интерференции", "Explain the profile through memory, attention, and interference", "Профильді жад, зейін және интерференция әрекеттесуімен түсіндіру")),
  24: decisions(
    l("Собрать 7-дневный дневник сна с временем света и подъёма", "Collect a 7-day sleep diary including light exposure and rise time", "Жарық пен ояну уақытын қамтитын 7 күндік ұйқы күнделігін жинау"),
    l("Сопоставить время и длительность сна в будни и выходные", "Compare sleep timing and duration on weekdays and weekends", "Жұмыс күндері мен демалыстағы ұйқы уақыты мен ұзақтығын салыстыру"),
    l("Разделить давление сна и задержку циркадной фазы", "Separate sleep pressure from delayed circadian phase", "Ұйқы қысымын циркадтық фазаның кешігуінен ажырату"),
    l("Сравнить стадии сна до и после ограничения сна", "Compare sleep stages before and after sleep restriction", "Ұйқыны шектеуге дейін және кейін ұйқы сатыларын салыстыру"),
    l("Проверить эффект утреннего света при постоянном времени подъёма", "Test morning light while keeping rise time constant", "Ояну уақытын тұрақты ұстап, таңғы жарық әсерін тексеру"),
    l("Объяснить результат взаимодействием гомеостата и циркадных часов", "Explain the result through interaction of sleep homeostasis and the circadian clock", "Нәтижені ұйқы гомеостаты мен циркадтық сағат әрекеттесуімен түсіндіру")),
  25: decisions(
    l("Зафиксировать исходные точность и время выполнения", "Record baseline accuracy and completion time", "Бастапқы дәлдік пен орындау уақытын тіркеу"),
    l("После серии тренировок повторно оценить точность и время", "Reassess accuracy and time after a training series", "Жаттығулар сериясынан кейін дәлдік пен уақытты қайта бағалау"),
    l("После отсрочки проверить удержание навыка без подсказки", "Test skill retention without cues after a delay", "Кідірістен кейін ишарасыз дағдының сақталуын тексеру"),
    l("На новой задаче отдельно измерить перенос", "Measure transfer separately on a novel task", "Жаңа тапсырмада көшуді бөлек өлшеу"),
    l("Сравнить практико-специфическое обучение и общий перенос", "Compare practice-specific learning with general transfer", "Жаттығуға тән үйренуді жалпы көшумен салыстыру"),
    l("Объяснить пластичность изменением сети, не обещая полного восстановления", "Explain plasticity as network change without claiming complete recovery", "Толық қалпына келуді уәде етпей, пластикалылықты желі өзгерісімен түсіндіру")),
};

const ui = {
  RU: {
    title: "Виртуальный пациент", patient: "Пациент", synthetic: "Синтетический учебный случай: данные не относятся к реальному человеку.",
    stages: ["Что узнать", "Что проверить", "Как это объяснить", "Чем проверить", "Какой вывод", "Итог"],
    tasks: ["Что важно узнать сначала?", "Что лучше проверить сейчас?", "Какой механизм лучше объясняет данные?", "Какой тест поможет проверить ваше предположение?", "Какой вывод лучше всего подходит к данным?", "Объясните весь случай одной понятной цепочкой."],
    good: ["Сначала уточните время, условия и распределение симптомов.", "Проверяйте именно ту функцию, которая связана с жалобой.", "Хорошее объяснение должно подходить ко всем главным данным.", "Исследование должно проверять предположение, а не заменять размышление.", "Вывод должен учитывать все важные данные и оставлять место для неопределённости.", "В конце свяжите: наблюдение → механизм → результат."],
    correct: ["Уточнить главные обстоятельства", "Проверить нужную функцию", "Связать данные с механизмом", "Проверить предположение", "Собрать все данные в вывод", "Объяснить цепочку от причины к результату"],
    wrongA: ["Сразу считать первое впечатление доказанным", "Ограничиться несвязанной общей пробой", "Назвать симптом вместо механизма", "Выбрать несвязанное исследование", "Считать один признак достаточным", "Запомнить только название"],
    wrongB: ["Пропустить сбор данных", "Не проводить осмотр", "Игнорировать противоречащие данные", "Отказаться от сравнения условий", "Скрыть неопределённость", "Перенести модель на любого пациента без проверки"],
  },
  EN: {
    title: "Virtual Patient", patient: "Patient", synthetic: "Synthetic teaching case: the data do not describe a real person.",
    stages: ["What to ask", "What to check", "How to explain it", "How to test it", "What to conclude", "Summary"],
    tasks: ["What is most important to ask first?", "What should you check now?", "Which mechanism best explains the data?", "Which test would check your idea?", "Which conclusion best fits the data?", "Explain the whole case as one clear chain."],
    good: ["Start by clarifying timing, context, and where the symptoms occur.", "Check the function that is directly linked to the complaint.", "A good explanation should fit all the main findings.", "A test should check your idea, not replace thinking.", "A conclusion should use all important findings and still allow uncertainty.", "Finish by linking observation → mechanism → result."],
    correct: ["Clarify the key facts", "Check the relevant function", "Link the findings to the mechanism", "Test the working idea", "Bring all findings into one conclusion", "Explain the chain from cause to result"],
    wrongA: ["Treat the first impression as proven", "Use only an unrelated general test", "Name a symptom instead of a mechanism", "Choose an unrelated investigation", "Treat one finding as sufficient", "Memorize only the label"],
    wrongB: ["Skip data collection", "Perform no examination", "Ignore conflicting data", "Avoid comparing conditions", "Hide uncertainty", "Apply the model to every patient without testing"],
  },
  KZ: {
    title: "Виртуалды пациент", patient: "Пациент", synthetic: "Синтетикалық оқу жағдайы: деректер нақты адамға қатысты емес.",
    stages: ["Не сұрау керек", "Нені тексеру керек", "Қалай түсіндіру керек", "Қалай тексеруге болады", "Қандай қорытынды", "Қорытынды"],
    tasks: ["Алдымен нені білу маңызды?", "Қазір нені тексерген дұрыс?", "Деректерді қай механизм жақсы түсіндіреді?", "Қай тексеру сіздің болжамыңызды тексереді?", "Қай қорытынды деректерге жақсы сәйкес келеді?", "Бүкіл жағдайды бір түсінікті тізбекпен түсіндіріңіз."],
    good: ["Алдымен уақытты, жағдайды және симптомдардың таралуын нақтылаңыз.", "Шағыммен тікелей байланысты қызметті тексеріңіз.", "Жақсы түсіндіру негізгі деректердің бәріне сәйкес болуы керек.", "Тексеру болжамды тексеруі керек, ойлаудың орнын баспауы тиіс.", "Қорытынды барлық маңызды деректі ескеріп, белгісіздікке орын қалдыруы керек.", "Соңында бақылау → механизм → нәтиже байланысын көрсетіңіз."],
    correct: ["Негізгі жағдайларды нақтылау", "Қажетті қызметті тексеру", "Деректерді механизммен байланыстыру", "Болжамды тексеру", "Барлық деректі қорытындыға біріктіру", "Себептен нәтижеге дейінгі тізбекті түсіндіру"],
    wrongA: ["Алғашқы әсерді бірден дәлелденген деп санау", "Тек байланыссыз жалпы сынамамен шектелу", "Механизм орнына симптомды атау", "Байланыссыз зерттеуді таңдау", "Бір белгіні жеткілікті деп санау", "Тек атауын жаттау"],
    wrongB: ["Дерек жинауды өткізіп жіберу", "Тексеру жүргізбеу", "Қайшы деректерді елемеу", "Жағдайларды салыстырмау", "Белгісіздікті жасыру", "Модельді тексерусіз кез келген пациентке қолдану"],
  },
} as const;

const consequenceCopy = {
  RU: {
    data: "Новые данные",
    correct: "Решение проверяет рабочую гипотезу. Получен результат:",
    weak: "Шаг не различает основные гипотезы. При целевой проверке обнаружено:",
    conflict: "Решение приводит к противоречию с данными. Для пересмотра учтите:",
    correctFeedback: "Вы опирались на данные случая — это правильный ход.",
    weakFeedback: "Выберите такую проверку, которая поможет отличить одно объяснение от другого.",
    conflictFeedback: "Посмотрите на все признаки ещё раз: выбранный вариант объясняет не всё.",
  },
  EN: {
    data: "New data",
    correct: "The decision tests the working hypothesis. The result is:",
    weak: "This step does not distinguish the main hypotheses. Targeted testing shows:",
    conflict: "The decision conflicts with the evidence. To revise it, consider:",
    correctFeedback: "You used the case data to make the decision — good approach.",
    weakFeedback: "Choose a check that helps tell one explanation from another.",
    conflictFeedback: "Look at all the findings again: this option does not explain the whole pattern.",
  },
  KZ: {
    data: "Жаңа деректер",
    correct: "Шешім жұмыс гипотезасын тексереді. Алынған нәтиже:",
    weak: "Бұл қадам негізгі гипотезаларды ажыратпайды. Бағытталған тексеру мынаны көрсетті:",
    conflict: "Шешім деректерге қайшы келеді. Қайта қарау үшін мынаны ескеріңіз:",
    correctFeedback: "Шешімде жағдай деректеріне сүйендіңіз — бұл дұрыс тәсіл.",
    weakFeedback: "Бір түсіндіруді екіншісінен ажыратуға көмектесетін тексеруді таңдаңыз.",
    conflictFeedback: "Барлық белгіні қайта қараңыз: бұл нұсқа деректердің бәрін түсіндірмейді.",
  },
} as const;

const stageNarrative: Record<Language, string[]> = {
  RU: [
    "Начинается разбор исходной ситуации. Сначала необходимо отделить устойчивые признаки от случайного наблюдения.",
    "После первичного сбора сведений появились результаты направленного осмотра. Они позволяют проверить, согласуется ли исходная гипотеза с функцией системы.",
    "Случай переходит к локализации физиологического механизма. Теперь важно объяснить совокупность данных, а не только назвать отдельный симптом.",
    "Получен результат исследования или контролируемой пробы. Его нужно интерпретировать вместе с предыдущими данными и условиями измерения.",
    "Доступны несколько независимых результатов. На этом этапе требуется объединить их и явно отметить данные, которые ограничивают вывод.",
    "Случай достиг итоговой точки. Необходимо построить связанную причинную цепочку от входного сигнала до наблюдаемого результата и обратной связи.",
  ],
  KZ: [
    "Бастапқы жағдайды талдау басталады. Алдымен тұрақты белгілерді кездейсоқ бақылаудан ажырату қажет.",
    "Алғашқы мәліметтер жиналғаннан кейін бағытталған тексеру нәтижелері алынды. Олар бастапқы гипотезаның жүйе қызметімен сәйкестігін тексеруге мүмкіндік береді.",
    "Жағдай физиологиялық механизмді локализациялау кезеңіне өтті. Енді жеке белгіні атау емес, барлық деректер жиынтығын түсіндіру маңызды.",
    "Зерттеу немесе бақыланатын сынама нәтижесі алынды. Оны алдыңғы деректермен және өлшеу шарттарымен бірге түсіндіру керек.",
    "Бірнеше тәуелсіз нәтиже қолжетімді. Бұл кезеңде оларды біріктіріп, қорытындыны шектейтін деректерді нақты көрсету қажет.",
    "Жағдай қорытынды кезеңге жетті. Кіріс сигналынан байқалған нәтижеге және кері байланысқа дейінгі себептік тізбекті құру қажет.",
  ],
  EN: [
    "The initial situation is now being assessed. The first task is to separate reproducible findings from a chance observation.",
    "Targeted examination data are now available after the initial history. They can test whether the working hypothesis matches the function of the system.",
    "The case now moves to localization of the physiological mechanism. The complete pattern must be explained rather than merely naming one symptom.",
    "A study or controlled-test result is now available. It must be interpreted together with the earlier evidence and the measurement conditions.",
    "Several independent results can now be compared. They should be integrated while explicitly retaining evidence that limits the conclusion.",
    "The case has reached its synthesis stage. A causal chain is needed from input signal through the observed result and relevant feedback.",
  ],
};

const stagePurpose: Record<Language, string[]> = {
  RU: ["Выберите действие, которое даст максимально различающие сведения и сохранит возможность проверить конкурирующие объяснения.", "Определите, какая проверка непосредственно оценивает функцию, связанную с жалобой или экспериментальным эффектом.", "Сопоставьте уровень организации, направление сигнала и ожидаемый рисунок нарушения; укажите, какие данные делают эту локализацию предпочтительной.", "Выберите исследование, которое меняет один информативный параметр или сравнивает контролируемые условия, а не заменяет рассуждение названием метода.", "Сформулируйте вывод, который учитывает совпадающие результаты, противоречия и пределы выбранной модели.", "Выберите итоговое объяснение, связывающее наблюдение с клеточным, системным или регуляторным механизмом без необоснованного клинического обобщения."],
  KZ: ["Бәсекелес түсіндірмелерді тексеру мүмкіндігін сақтай отырып, ең ажыратушы мәлімет беретін әрекетті таңдаңыз.", "Шағымға немесе эксперименттік әсерге байланысты қызметті тікелей бағалайтын тексеруді анықтаңыз.", "Ұйымдасу деңгейін, сигнал бағытын және күтілетін бұзылыс үлгісін салыстырып, осы локализацияны қолдайтын деректерді көрсетіңіз.", "Ойлауды әдіс атауымен алмастырмай, бір ақпараттық параметрді өзгертетін немесе бақыланатын жағдайларды салыстыратын зерттеуді таңдаңыз.", "Сәйкес нәтижелерді, қайшылықтарды және модель шектерін ескеретін қорытынды жасаңыз.", "Бақылауды жасушалық, жүйелік немесе реттеуші механизммен байланыстыратын, негізсіз клиникалық жалпылаусыз қорытынды түсіндірмені таңдаңыз."],
  EN: ["Choose the action that provides the most discriminating evidence while keeping competing explanations testable.", "Identify the examination that directly assesses the function linked to the complaint or experimental effect.", "Relate organizational level, signal direction, and the expected deficit pattern, and identify the evidence favoring that localization.", "Choose a study that changes one informative variable or compares controlled conditions instead of replacing reasoning with a test name.", "Form a conclusion that accounts for convergent findings, contradictions, and the limits of the selected model.", "Choose a final explanation linking the observation to a cellular, systems, or regulatory mechanism without unsupported clinical generalization."],
};

function cleanLearnerTask(value: string, language: Language) {
  if (language === "RU") return value
    .replace(/^По СРО \d+(?:–\d+)? /u, "")
    .replace(/^По СРО \d+ и ПЗ \d+ /u, "")
    .replace(/По СРО \d+(?:–\d+)? /gu, "");
  if (language === "KZ") return value
    .replace(/^СРО \d+(?:–\d+)? (?:мен ПЗ \d+ )?бойынша /u, "")
    .replace(/СРО \d+(?:–\d+)? бойынша /gu, "");
  return value
    .replace(/^Using ISW \d+(?:–\d+)?,? /u, "")
    .replace(/^Use ISW \d+(?:–\d+)? and Practical \d+ to /u, "")
    .replace(/,? linking to ISW \d+(?:–\d+)?/gu, "")
    .replace(/ISW \d+(?:–\d+)?/gu, "the available evidence");
}

function naturalProfile(value: string, language: Language) {
  if (language === "RU") return value.replace(/^Пациент учебного случая,/u, "Пациент,");
  if (language === "EN") return value.replace(/^Teaching-case patient,/u, "Patient,");
  return value.replace(/^(\d+ жастағы) оқу жағдайының пациенті/u, "$1 пациент");
}

const evidenceLead: Record<Language, string[][]> = {
  RU: [
    ["При направленной первичной проверке установлено:", "Повторная проба дала воспроизводимый результат:", "Сопоставление сторон и условий показало:"],
    ["После стандартизированного осмотра зарегистрировано:", "При контроле исходных условий обнаружено:", "Функциональная проба уточнила:"],
    ["Карта сохранных и нарушенных функций показывает:", "Анализ распределения признаков выявил:", "Проверка конкурирующей локализации показала:"],
    ["В контролируемом исследовании получено:", "После исключения технического искажения установлено:", "Повтор измерения в сопоставимых условиях показал:"],
    ["Совместный анализ независимых результатов показывает:", "Проверка вывода на противоречия выявила:", "Сопоставление с сохранными функциями установило:"],
    ["На контрольном этапе воспроизведена следующая закономерность:", "После коррекции условий результат сохранился:", "Итоговое сравнение исходного и повторного измерения показало:"],
  ],
  EN: [
    ["Targeted initial testing established:", "The repeated test produced a reproducible result:", "Comparison across sides and conditions showed:"],
    ["Standardized examination recorded:", "Control of baseline conditions revealed:", "The functional test clarified:"],
    ["The map of impaired and preserved functions shows:", "Analysis of the finding distribution revealed:", "Testing the competing localization showed:"],
    ["The controlled investigation found:", "After technical distortion was excluded, the following remained:", "Repeat measurement under matched conditions showed:"],
    ["Joint analysis of independent results shows:", "Checking the conclusion for contradictions revealed:", "Comparison with preserved functions established:"],
    ["The control stage reproduced this relationship:", "The result persisted after conditions were corrected:", "Final comparison of baseline and repeat measurements showed:"],
  ],
  KZ: [
    ["Бағытталған бастапқы тексеру мынаны анықтады:", "Қайталама сынама тұрақты нәтиже берді:", "Жақтар мен жағдайларды салыстыру мынаны көрсетті:"],
    ["Стандартталған тексеруде мыналар тіркелді:", "Бастапқы жағдайларды бақылау кезінде мыналар анықталды:", "Функциялық сынама мынаны нақтылады:"],
    ["Бұзылған және сақталған қызметтер картасы мынаны көрсетеді:", "Белгілердің таралуын талдау мынаны анықтады:", "Бәсекелес локализацияны тексеру мынаны көрсетті:"],
    ["Бақыланатын зерттеуде мына нәтиже алынды:", "Техникалық бұрмалану алынып тасталғаннан кейін мыналар сақталды:", "Салыстырмалы жағдайда өлшеуді қайталау мынаны көрсетті:"],
    ["Тәуелсіз нәтижелерді бірге талдау мынаны көрсетеді:", "Қорытындыны қайшылыққа тексеру мынаны анықтады:", "Сақталған қызметтермен салыстыру мынаны көрсетті:"],
    ["Бақылау кезеңінде мына заңдылық қайта алынды:", "Жағдайлар түзетілгеннен кейін нәтиже сақталды:", "Бастапқы және қайталама өлшемдерді қорытынды салыстыру мынаны көрсетті:"],
  ],
};

function subjectTask(language: Language, stage: number, observation: string) {
  const tasks: Record<Language, string[]> = {
    RU: [
      `Наблюдение на этом этапе: ${observation} Что следует проверить первым? Выберите действие, которое непосредственно проверяет наблюдаемый признак.`,
      `Наблюдение на этом этапе: ${observation} Какое действие напрямую сравнит нарушенную функцию с сохранённой?`,
      `Наблюдение на этом этапе: ${observation} Какое объяснение связывает этот признак с конкретным механизмом нервной системы?`,
      `Наблюдение на этом этапе: ${observation} Какое действие позволит различить возможные механизмы результата?`,
      `Наблюдение на этом этапе: ${observation} Какой вывод учитывает все полученные данные, а не один признак?`,
      `Финальная проверка: ${observation} Какое объяснение лучше всего показывает цепочку «причина → изменение → результат»?`,
    ],
    EN: [
      `Observation at this stage: ${observation} What should be checked first? Choose the action that directly tests the observed feature.`,
      `Observation at this stage: ${observation} Which action directly compares the impaired function with a preserved one?`,
      `Observation at this stage: ${observation} Which explanation links this feature to a specific nervous-system mechanism?`,
      `Observation at this stage: ${observation} Which action can distinguish the possible mechanisms behind the result?`,
      `Observation at this stage: ${observation} Which conclusion accounts for all the case data rather than one feature?`,
      `Final check: ${observation} Which explanation best shows the chain “cause → change → result”?`,
    ],
    KZ: [
      `Осы кезеңдегі бақылау: ${observation} Алдымен нені тексеру керек? Бақыланған белгіні тікелей тексеретін әрекетті таңдаңыз.`,
      `Осы кезеңдегі бақылау: ${observation} Қай әрекет бұзылған қызметті сақталған қызметпен тікелей салыстырады?`,
      `Осы кезеңдегі бақылау: ${observation} Қай түсіндіру бұл белгіні жүйке жүйесінің нақты механизмімен байланыстырады?`,
      `Осы кезеңдегі бақылау: ${observation} Қай әрекет нәтиженің ықтимал механизмдерін ажыратуға мүмкіндік береді?`,
      `Осы кезеңдегі бақылау: ${observation} Қай қорытынды бір белгіні емес, жағдайдағы барлық деректі ескереді?`,
      `Қорытынды тексеру: ${observation} «Себеп → өзгеріс → нәтиже» тізбегін қай түсіндіру жақсы көрсетеді?`,
    ],
  };
  return tasks[language][stage];
}

function subjectMentor(language: Language, stage: number, observation: string, conclusion: string, correctDecision: string) {
  const comments: Record<Language, string[]> = {
    RU: [
      `Здесь важно проверить главный признак напрямую. Поэтому вариант «${correctDecision}» подходит лучше. ${conclusion}`,
      `Сравните нарушенную функцию с сохранной. Вариант «${correctDecision}» делает это наиболее прямо. ${conclusion}`,
      `Не ориентируйтесь только на самый заметный симптом. Вариант «${correctDecision}» лучше связывает признак с уровнем работы нервной системы. ${conclusion}`,
      `Нужен такой шаг, при котором разные механизмы дали бы разные результаты. Это лучше всего делает вариант «${correctDecision}». ${conclusion}`,
      `Хороший вывод должен учитывать все предыдущие данные, а не один признак. Поэтому лучше подходит «${correctDecision}». ${conclusion}`,
      `Финальное объяснение должно показать, как причина приводит к изменению и затем к результату. Вариант «${correctDecision}» делает эту связь наиболее ясно. ${conclusion}`,
    ],
    EN: [
      `The key finding should be tested directly. That is why “${correctDecision}” is the best choice here. ${conclusion}`,
      `Compare the impaired function with a preserved one. “${correctDecision}” does this most directly. ${conclusion}`,
      `Do not rely only on the most obvious sign. “${correctDecision}” better links the finding to the level of nervous-system function. ${conclusion}`,
      `Choose a step where different mechanisms would produce different results. “${correctDecision}” does this best. ${conclusion}`,
      `A good conclusion uses all previous findings, not just one sign. That is why “${correctDecision}” fits best. ${conclusion}`,
      `The final explanation should show how cause leads to change and then to the result. “${correctDecision}” shows that link most clearly. ${conclusion}`,
    ],
    KZ: [
      `Негізгі белгіні тікелей тексеру маңызды. Сондықтан «${correctDecision}» нұсқасы дұрысырақ. ${conclusion}`,
      `Бұзылған қызметті сақталған қызметпен салыстырыңыз. Мұны «${correctDecision}» нұсқасы ең тікелей көрсетеді. ${conclusion}`,
      `Тек ең айқын белгіге сүйенбеңіз. «${correctDecision}» бұл белгіні жүйке жүйесінің жұмыс деңгейімен жақсы байланыстырады. ${conclusion}`,
      `Әртүрлі механизмдер әртүрлі нәтиже беретін қадам керек. Мұны «${correctDecision}» нұсқасы жақсы орындайды. ${conclusion}`,
      `Жақсы қорытынды бір ғана белгіге емес, барлық алдыңғы дерекке сүйенуі керек. Сондықтан «${correctDecision}» жақсырақ. ${conclusion}`,
      `Соңғы түсіндіру себептің өзгеріске, ал өзгерістің нәтижеге қалай әкелетінін көрсетуі керек. «${correctDecision}» бұл байланысты анық көрсетеді. ${conclusion}`,
    ],
  };
  return comments[language][stage];
}

export const defaultVirtualPatientId = "original";

const supplementalPatientCases: Record<number, { id:string; scenario:(language:Language)=>VirtualPatientScenario }[]> = {
  1: [{ id:m1PublishedId, scenario:m1Published }, { id:m1R26Id, scenario:m1R26 }, { id:m1R28Id, scenario:m1R28 }, { id:m1R29Id, scenario:m1R29 }, { id:m1R30Id, scenario:m1R30 }, { id:m1R31Id, scenario:m1R31 }, { id:m1R33Id, scenario:(language)=>orderFreshPatientChoices(m1R33(language)) }, { id:m1R36Id, scenario:(language)=>orderFreshPatientChoices(m1R36(language)) }, { id:m1R39Id, scenario:(language)=>orderFreshPatientChoices(m1R39(language)) }, { id:m1R40Id, scenario:(language)=>orderFreshPatientChoices(m1R40(language)) }, { id:m1R42Id, scenario:(language)=>orderFreshPatientChoices(m1R42(language)) }, { id:m1R43Id, scenario:(language)=>orderFreshPatientChoices(m1R43(language)) }, { id:m1R44Id, scenario:(language)=>orderFreshPatientChoices(m1R44(language)) }, { id:m1R51Id, scenario:(language)=>orderFreshPatientChoices(m1R51(language)) }, { id:m1R52Id, scenario:(language)=>orderFreshPatientChoices(m1R52(language)) }],
  2: [{ id:m2BatchId, scenario:m2Batch }, { id:m2R24Id, scenario:m2R24 }, { id:m2R27Id, scenario:m2R27 }, { id:m2R28Id, scenario:m2R28 }, { id:m2R29Id, scenario:m2R29 }, { id:m2R31Id, scenario:m2R31 }, { id:m2R33Id, scenario:(language)=>orderFreshPatientChoices(m2R33(language)) }, { id:m2R36Id, scenario:(language)=>orderFreshPatientChoices(m2R36(language)) }, { id:m2R39Id, scenario:(language)=>orderFreshPatientChoices(m2R39(language)) }, { id:m2R40Id, scenario:(language)=>orderFreshPatientChoices(m2R40(language)) }, { id:m2R42Id, scenario:(language)=>orderFreshPatientChoices(m2R42(language)) }, { id:m2R43Id, scenario:(language)=>orderFreshPatientChoices(m2R43(language)) }, { id:m2R44Id, scenario:(language)=>orderFreshPatientChoices(m2R44(language)) }, { id:m2R51Id, scenario:(language)=>orderFreshPatientChoices(m2R51(language)) }, { id:m2R52Id, scenario:(language)=>orderFreshPatientChoices(m2R52(language)) }, { id:m2R53Id, scenario:(language)=>orderFreshPatientChoices(m2R53(language)) }, { id:m2R54Id, scenario:(language)=>orderFreshPatientChoices(m2R54(language)) }],
  12: [{ id:m12BatchId, scenario:m12Batch }, { id:m12R24Id, scenario:m12R24 }, { id:m12R28Id, scenario:m12R28 }, { id:m12R29Id, scenario:m12R29 }, { id:m12R31Id, scenario:m12R31 }, { id:m12R32Id, scenario:m12R32 }, { id:m12R33Id, scenario:(language)=>orderFreshPatientChoices(m12R33(language)) }, { id:m12R35Id, scenario:(language)=>orderFreshPatientChoices(m12R35(language)) }, { id:m12R36Id, scenario:(language)=>orderFreshPatientChoices(m12R36(language)) }, { id:m12R39Id, scenario:(language)=>orderFreshPatientChoices(m12R39(language)) }, { id:m12R42Id, scenario:(language)=>orderFreshPatientChoices(m12R42(language)) }, { id:m12R43Id, scenario:(language)=>orderFreshPatientChoices(m12R43(language)) }],
  18: [{ id:m18BatchId, scenario:m18Batch }, { id:m18R24Id, scenario:m18R24 }, { id:m18R28Id, scenario:m18R28 }, { id:m18R29Id, scenario:m18R29 }, { id:m18R31Id, scenario:m18R31 }, { id:m18R33Id, scenario:(language)=>orderFreshPatientChoices(m18R33(language)) }, { id:m18R34Id, scenario:(language)=>orderFreshPatientChoices(m18R34(language)) }, { id:m18R35Id, scenario:(language)=>orderFreshPatientChoices(m18R35(language)) }, { id:m18R40Id, scenario:(language)=>orderFreshPatientChoices(m18R40(language)) }, { id:m18R42Id, scenario:(language)=>orderFreshPatientChoices(m18R42(language)) }],
  16: [{ id:m16R19Id, scenario:m16R19 }, { id:m16R25Id, scenario:m16R25 }, { id:m16R28Id, scenario:m16R28 }, { id:m16R29Id, scenario:m16R29 }, { id:m16R31Id, scenario:m16R31 }, { id:m16R32Id, scenario:m16R32 }, { id:m16R34Id, scenario:(language)=>orderFreshPatientChoices(m16R34(language)) }, { id:m16R39Id, scenario:(language)=>orderFreshPatientChoices(m16R39(language)) }, { id:m16R40Id, scenario:(language)=>orderFreshPatientChoices(m16R40(language)) }, { id:m16R42Id, scenario:(language)=>orderFreshPatientChoices(m16R42(language)) }, { id:m16R43Id, scenario:(language)=>orderFreshPatientChoices(m16R43(language)) }, { id:m16R51Id, scenario:(language)=>orderFreshPatientChoices(m16R51(language)) }, { id:m16R52Id, scenario:(language)=>orderFreshPatientChoices(m16R52(language)) }, { id:m16R53Id, scenario:(language)=>orderFreshPatientChoices(m16R53(language)) }, { id:m16R54Id, scenario:(language)=>orderFreshPatientChoices(m16R54(language)) }],
  19: [{ id:m19R19Id, scenario:m19R19 }, { id:m19R25Id, scenario:m19R25 }, { id:m19R28Id, scenario:m19R28 }, { id:m19R29Id, scenario:m19R29 }, { id:m19R31Id, scenario:m19R31 }, { id:m19R33Id, scenario:(language)=>orderFreshPatientChoices(m19R33(language)) }, { id:m19R34Id, scenario:(language)=>orderFreshPatientChoices(m19R34(language)) }, { id:m19R35Id, scenario:(language)=>orderFreshPatientChoices(m19R35(language)) }, { id:m19R36Id, scenario:(language)=>orderFreshPatientChoices(m19R36(language)) }, { id:m19R37Id, scenario:(language)=>orderFreshPatientChoices(m19R37(language)) }, { id:m19R40Id, scenario:(language)=>orderFreshPatientChoices(m19R40(language)) }, { id:m19R42Id, scenario:(language)=>orderFreshPatientChoices(m19R42(language)) }, { id:m19R44Id, scenario:(language)=>orderFreshPatientChoices(m19R44(language)) }],
  25: [{ id:m25BatchId, scenario:m25Batch }, { id:m25R23Id, scenario:m25R23 }, { id:m25R28Id, scenario:m25R28 }, { id:m25R29Id, scenario:m25R29 }, { id:m25R31Id, scenario:m25R31 }, { id:m25R33Id, scenario:(language)=>orderFreshPatientChoices(m25R33(language)) }, { id:m25R35Id, scenario:(language)=>orderFreshPatientChoices(m25R35(language)) }, { id:m25R36Id, scenario:(language)=>orderFreshPatientChoices(m25R36(language)) }, { id:m25R37Id, scenario:(language)=>orderFreshPatientChoices(m25R37(language)) }, { id:m25R39Id, scenario:(language)=>orderFreshPatientChoices(m25R39(language)) }, { id:m25R41Id, scenario:(language)=>orderFreshPatientChoices(m25R41(language)) }, { id:m25R43Id, scenario:(language)=>orderFreshPatientChoices(m25R43(language)) }, { id:m25R44Id, scenario:(language)=>orderFreshPatientChoices(m25R44(language)) }, { id:m25R51Id, scenario:(language)=>orderFreshPatientChoices(m25R51(language)) }, { id:m25R52Id, scenario:(language)=>orderFreshPatientChoices(m25R52(language)) }, { id:m25R53Id, scenario:(language)=>orderFreshPatientChoices(m25R53(language)) }, { id:m25R54Id, scenario:(language)=>orderFreshPatientChoices(m25R54(language)) }],
  3: [{ id:m3CaseId, scenario:m3Case }, { id:m3R21Id, scenario:m3R21 }, { id:m3R27Id, scenario:m3R27 }, { id:m3R28Id, scenario:m3R28 }, { id:m3R29Id, scenario:m3R29 }, { id:m3R31Id, scenario:m3R31 }, { id:m3R33Id, scenario:(language)=>orderFreshPatientChoices(m3R33(language)) }, { id:m3R36Id, scenario:(language)=>orderFreshPatientChoices(m3R36(language)) }, { id:m3R39Id, scenario:(language)=>orderFreshPatientChoices(m3R39(language)) }, { id:m3R40Id, scenario:(language)=>orderFreshPatientChoices(m3R40(language)) }, { id:m3R42Id, scenario:(language)=>orderFreshPatientChoices(m3R42(language)) }, { id:m3R43Id, scenario:(language)=>orderFreshPatientChoices(m3R43(language)) }, { id:m3R44Id, scenario:(language)=>orderFreshPatientChoices(m3R44(language)) }, { id:m3R51Id, scenario:(language)=>orderFreshPatientChoices(m3R51(language)) }, { id:m3R52Id, scenario:(language)=>orderFreshPatientChoices(m3R52(language)) }, { id:m3R53Id, scenario:(language)=>orderFreshPatientChoices(m3R53(language)) }],
  4: [{ id:m4CaseId, scenario:m4Case }, { id:m4R22Id, scenario:m4R22 }, { id:m4R27Id, scenario:m4R27 }, { id:m4R28Id, scenario:m4R28 }, { id:m4R29Id, scenario:m4R29 }, { id:m4R31Id, scenario:m4R31 }, { id:m4R33Id, scenario:(language)=>orderFreshPatientChoices(m4R33(language)) }, { id:m4R36Id, scenario:(language)=>orderFreshPatientChoices(m4R36(language)) }, { id:m4R39Id, scenario:(language)=>orderFreshPatientChoices(m4R39(language)) }, { id:m4R40Id, scenario:(language)=>orderFreshPatientChoices(m4R40(language)) }, { id:m4R42Id, scenario:(language)=>orderFreshPatientChoices(m4R42(language)) }, { id:m4R43Id, scenario:(language)=>orderFreshPatientChoices(m4R43(language)) }, { id:m4R44Id, scenario:(language)=>orderFreshPatientChoices(m4R44(language)) }, { id:m4R51Id, scenario:(language)=>orderFreshPatientChoices(m4R51(language)) }, { id:m4R52Id, scenario:(language)=>orderFreshPatientChoices(m4R52(language)) }, { id:m4R53Id, scenario:(language)=>orderFreshPatientChoices(m4R53(language)) }, { id:m4R54Id, scenario:(language)=>orderFreshPatientChoices(m4R54(language)) }],
  5: [{ id:m5CaseId, scenario:m5Case }, { id:m5R19Id, scenario:m5R19 }, { id:m5R26Id, scenario:m5R26 }, { id:m5R28Id, scenario:m5R28 }, { id:m5R29Id, scenario:m5R29 }, { id:m5R31Id, scenario:m5R31 }, { id:m5R33Id, scenario:(language)=>orderFreshPatientChoices(m5R33(language)) }, { id:m5R36Id, scenario:(language)=>orderFreshPatientChoices(m5R36(language)) }, { id:m5R39Id, scenario:(language)=>orderFreshPatientChoices(m5R39(language)) }, { id:m5R40Id, scenario:(language)=>orderFreshPatientChoices(m5R40(language)) }, { id:m5R42Id, scenario:(language)=>orderFreshPatientChoices(m5R42(language)) }, { id:m5R43Id, scenario:(language)=>orderFreshPatientChoices(m5R43(language)) }, { id:m5R44Id, scenario:(language)=>orderFreshPatientChoices(m5R44(language)) }, { id:m5R51Id, scenario:(language)=>orderFreshPatientChoices(m5R51(language)) }, { id:m5R52Id, scenario:(language)=>orderFreshPatientChoices(m5R52(language)) }, { id:m5R53Id, scenario:(language)=>orderFreshPatientChoices(m5R53(language)) }, { id:m5R54Id, scenario:(language)=>orderFreshPatientChoices(m5R54(language)) }],
  7: [{ id:m7CaseId, scenario:m7Case }, { id:m7R21Id, scenario:m7R21 }, { id:m7R26Id, scenario:m7R26 }, { id:m7R28Id, scenario:m7R28 }, { id:m7R30Id, scenario:m7R30 }, { id:m7R31Id, scenario:m7R31 }, { id:m7R33Id, scenario:(language)=>orderFreshPatientChoices(m7R33(language)) }, { id:m7R36Id, scenario:(language)=>orderFreshPatientChoices(m7R36(language)) }, { id:m7R39Id, scenario:(language)=>orderFreshPatientChoices(m7R39(language)) }, { id:m7R40Id, scenario:(language)=>orderFreshPatientChoices(m7R40(language)) }, { id:m7R42Id, scenario:(language)=>orderFreshPatientChoices(m7R42(language)) }, { id:m7R43Id, scenario:(language)=>orderFreshPatientChoices(m7R43(language)) }, { id:m7R44Id, scenario:(language)=>orderFreshPatientChoices(m7R44(language)) }, { id:m7R51Id, scenario:(language)=>orderFreshPatientChoices(m7R51(language)) }, { id:m7R52Id, scenario:(language)=>orderFreshPatientChoices(m7R52(language)) }],
  8: [{ id:m8CaseId, scenario:m8Case }, { id:m8R21Id, scenario:m8R21 }, { id:m8R28Id, scenario:m8R28 }, { id:m8R29Id, scenario:m8R29 }, { id:m8R30Id, scenario:m8R30 }, { id:m8R31Id, scenario:m8R31 }, { id:m8R33Id, scenario:(language)=>orderFreshPatientChoices(m8R33(language)) }, { id:m8R35Id, scenario:(language)=>orderFreshPatientChoices(m8R35(language)) }, { id:m8R39Id, scenario:(language)=>orderFreshPatientChoices(m8R39(language)) }, { id:m8R42Id, scenario:(language)=>orderFreshPatientChoices(m8R42(language)) }],
  9: [{ id:m9CaseId, scenario:m9Case }, { id:m9R22Id, scenario:m9R22 }, { id:m9R27Id, scenario:m9R27 }, { id:m9R28Id, scenario:m9R28 }, { id:m9R30Id, scenario:m9R30 }, { id:m9R31Id, scenario:m9R31 }, { id:m9R33Id, scenario:(language)=>orderFreshPatientChoices(m9R33(language)) }, { id:m9R39Id, scenario:(language)=>orderFreshPatientChoices(m9R39(language)) }, { id:m9R40Id, scenario:(language)=>orderFreshPatientChoices(m9R40(language)) }, { id:m9R42Id, scenario:(language)=>orderFreshPatientChoices(m9R42(language)) }, { id:m9R43Id, scenario:(language)=>orderFreshPatientChoices(m9R43(language)) }, { id:m9R44Id, scenario:(language)=>orderFreshPatientChoices(m9R44(language)) }, { id:m9R51Id, scenario:(language)=>orderFreshPatientChoices(m9R51(language)) }],
  10: [{ id:pontineCaseId, scenario:pontineCase }, { id:m10R23Id, scenario:m10R23 }, { id:m10R27Id, scenario:m10R27 }, { id:m10R28Id, scenario:m10R28 }, { id:m10R30Id, scenario:m10R30 }, { id:m10R32Id, scenario:m10R32 }, { id:m10R33Id, scenario:(language)=>orderFreshPatientChoices(m10R33(language)) }, { id:m10R35Id, scenario:(language)=>orderFreshPatientChoices(m10R35(language)) }, { id:m10R39Id, scenario:(language)=>orderFreshPatientChoices(m10R39(language)) }, { id:m10R42Id, scenario:(language)=>orderFreshPatientChoices(m10R42(language)) }, { id:m10R43Id, scenario:(language)=>orderFreshPatientChoices(m10R43(language)) }],
  11: [{ id:m11BatchId, scenario:m11Batch }, { id:m11R24Id, scenario:m11R24 }, { id:m11R28Id, scenario:m11R28 }, { id:m11R29Id, scenario:m11R29 }, { id:m11R31Id, scenario:m11R31 }, { id:m11R32Id, scenario:m11R32 }, { id:m11R33Id, scenario:(language)=>orderFreshPatientChoices(m11R33(language)) }, { id:m11R39Id, scenario:(language)=>orderFreshPatientChoices(m11R39(language)) }, { id:m11R40Id, scenario:(language)=>orderFreshPatientChoices(m11R40(language)) }, { id:m11R42Id, scenario:(language)=>orderFreshPatientChoices(m11R42(language)) }, { id:m11R43Id, scenario:(language)=>orderFreshPatientChoices(m11R43(language)) }, { id:m11R51Id, scenario:(language)=>orderFreshPatientChoices(m11R51(language)) }, { id:m11R52Id, scenario:(language)=>orderFreshPatientChoices(m11R52(language)) }],
  15: [{ id:m15BatchId, scenario:m15Batch }, { id:m15R25Id, scenario:m15R25 }, { id:m15R28Id, scenario:m15R28 }, { id:m15R29Id, scenario:m15R29 }, { id:m15R31Id, scenario:m15R31 }, { id:m15R32Id, scenario:m15R32 }, { id:m15R34Id, scenario:(language)=>orderFreshPatientChoices(m15R34(language)) }, { id:m15R39Id, scenario:(language)=>orderFreshPatientChoices(m15R39(language)) }, { id:m15R40Id, scenario:(language)=>orderFreshPatientChoices(m15R40(language)) }, { id:m15R42Id, scenario:(language)=>orderFreshPatientChoices(m15R42(language)) }, { id:m15R43Id, scenario:(language)=>orderFreshPatientChoices(m15R43(language)) }, { id:m15R51Id, scenario:(language)=>orderFreshPatientChoices(m15R51(language)) }, { id:m15R52Id, scenario:(language)=>orderFreshPatientChoices(m15R52(language)) }, { id:m15R53Id, scenario:(language)=>orderFreshPatientChoices(m15R53(language)) }],
  17: [{ id:m17BatchId, scenario:m17Batch }, { id:m17R25Id, scenario:m17R25 }, { id:m17R28Id, scenario:m17R28 }, { id:m17R29Id, scenario:m17R29 }, { id:m17R31Id, scenario:m17R31 }, { id:m17R33Id, scenario:(language)=>orderFreshPatientChoices(m17R33(language)) }, { id:m17R34Id, scenario:(language)=>orderFreshPatientChoices(m17R34(language)) }, { id:m17R35Id, scenario:(language)=>orderFreshPatientChoices(m17R35(language)) }, { id:m17R36Id, scenario:(language)=>orderFreshPatientChoices(m17R36(language)) }, { id:m17R37Id, scenario:(language)=>orderFreshPatientChoices(m17R37(language)) }, { id:m17R38Id, scenario:(language)=>orderFreshPatientChoices(m17R38(language)) }, { id:m17R40Id, scenario:(language)=>orderFreshPatientChoices(m17R40(language)) }, { id:m17R42Id, scenario:(language)=>orderFreshPatientChoices(m17R42(language)) }, { id:m17R44Id, scenario:(language)=>orderFreshPatientChoices(m17R44(language)) }, { id:m17R51Id, scenario:(language)=>orderFreshPatientChoices(m17R51(language)) }, { id:m17R52Id, scenario:(language)=>orderFreshPatientChoices(m17R52(language)) }, { id:m17R53Id, scenario:(language)=>orderFreshPatientChoices(m17R53(language)) }, { id:m17R54Id, scenario:(language)=>orderFreshPatientChoices(m17R54(language)) }],
  20: [{ id:visualCaseId, scenario:visualCase }, { id:m20BatchId, scenario:m20Batch }, { id:m20R26Id, scenario:m20R26 }, { id:m20R29Id, scenario:m20R29 }, { id:m20R30Id, scenario:m20R30 }, { id:m20R32Id, scenario:m20R32 }, { id:m20R34Id, scenario:(language)=>orderFreshPatientChoices(m20R34(language)) }, { id:m20R35Id, scenario:(language)=>orderFreshPatientChoices(m20R35(language)) }, { id:m20R36Id, scenario:(language)=>orderFreshPatientChoices(m20R36(language)) }, { id:m20R40Id, scenario:(language)=>orderFreshPatientChoices(m20R40(language)) }, { id:m20R42Id, scenario:(language)=>orderFreshPatientChoices(m20R42(language)) }, { id:m20R61Id, scenario:(language)=>orderFreshPatientChoices(m20R61(language)) }],
  22: [{ id:autonomicCaseId, scenario:autonomicCase }, { id:m22R22Id, scenario:m22R22 }, { id:m22R27Id, scenario:m22R27 }, { id:m22R29Id, scenario:m22R29 }, { id:m22R30Id, scenario:m22R30 }, { id:m22R32Id, scenario:m22R32 }, { id:m22R34Id, scenario:(language)=>orderFreshPatientChoices(m22R34(language)) }, { id:m22R39Id, scenario:(language)=>orderFreshPatientChoices(m22R39(language)) }, { id:m22R40Id, scenario:(language)=>orderFreshPatientChoices(m22R40(language)) }, { id:m22R43Id, scenario:(language)=>orderFreshPatientChoices(m22R43(language)) }, { id:m22R44Id, scenario:(language)=>orderFreshPatientChoices(m22R44(language)) }, { id:m22R51Id, scenario:(language)=>orderFreshPatientChoices(m22R51(language)) }, { id:m22R59Id, scenario:(language)=>orderFreshPatientChoices(m22R59(language)) }],
  6: [{ id:m6SimulationId, scenario:m6Simulation }, { id:m6R23Id, scenario:m6R23 }, { id:m6R27Id, scenario:m6R27 }, { id:m6R28Id, scenario:m6R28 }, { id:m6R30Id, scenario:m6R30 }, { id:m6R31Id, scenario:m6R31 }, { id:m6R33Id, scenario:(language)=>orderFreshPatientChoices(m6R33(language)) }, { id:m6R36Id, scenario:(language)=>orderFreshPatientChoices(m6R36(language)) }, { id:m6R39Id, scenario:(language)=>orderFreshPatientChoices(m6R39(language)) }, { id:m6R40Id, scenario:(language)=>orderFreshPatientChoices(m6R40(language)) }, { id:m6R42Id, scenario:(language)=>orderFreshPatientChoices(m6R42(language)) }, { id:m6R43Id, scenario:(language)=>orderFreshPatientChoices(m6R43(language)) }, { id:m6R44Id, scenario:(language)=>orderFreshPatientChoices(m6R44(language)) }, { id:m6R51Id, scenario:(language)=>orderFreshPatientChoices(m6R51(language)) }, { id:m6R52Id, scenario:(language)=>orderFreshPatientChoices(m6R52(language)) }, { id:m6R53Id, scenario:(language)=>orderFreshPatientChoices(m6R53(language)) }, { id:m6R54Id, scenario:(language)=>orderFreshPatientChoices(m6R54(language)) }, { id:m6R59Id, scenario:(language)=>orderFreshPatientChoices(m6R59(language)) }],
  13: [{ id:m13RecordedId, scenario:m13Recorded }, { id:m13R22Id, scenario:m13R22 }, { id:m13R28Id, scenario:m13R28 }, { id:m13R29Id, scenario:m13R29 }, { id:m13R31Id, scenario:m13R31 }, { id:m13R32Id, scenario:m13R32 }, { id:m13R33Id, scenario:(language)=>orderFreshPatientChoices(m13R33(language)) }, { id:m13R39Id, scenario:(language)=>orderFreshPatientChoices(m13R39(language)) }, { id:m13R40Id, scenario:(language)=>orderFreshPatientChoices(m13R40(language)) }, { id:m13R42Id, scenario:(language)=>orderFreshPatientChoices(m13R42(language)) }, { id:m13R43Id, scenario:(language)=>orderFreshPatientChoices(m13R43(language)) }, { id:m13R51Id, scenario:(language)=>orderFreshPatientChoices(m13R51(language)) }, { id:m13R52Id, scenario:(language)=>orderFreshPatientChoices(m13R52(language)) }],
  14: [{ id:m14SimulationId, scenario:m14Simulation }, { id:m14R23Id, scenario:m14R23 }, { id:m14R27Id, scenario:m14R27 }, { id:m14R28Id, scenario:m14R28 }, { id:m14R30Id, scenario:m14R30 }, { id:m14R32Id, scenario:m14R32 }, { id:m14R33Id, scenario:(language)=>orderFreshPatientChoices(m14R33(language)) }, { id:m14R35Id, scenario:(language)=>orderFreshPatientChoices(m14R35(language)) }, { id:m14R39Id, scenario:(language)=>orderFreshPatientChoices(m14R39(language)) }, { id:m14R42Id, scenario:(language)=>orderFreshPatientChoices(m14R42(language)) }, { id:m14R43Id, scenario:(language)=>orderFreshPatientChoices(m14R43(language)) }, { id:m14R51Id, scenario:(language)=>orderFreshPatientChoices(m14R51(language)) }],
  21: [{ id:m21RecordedId, scenario:m21Recorded }, { id:m21SmellSimulationId, scenario:m21SmellSimulation }, { id:m21VestibularRecordedId, scenario:m21VestibularRecorded }, { id:m21R29Id, scenario:m21R29 }, { id:m21R30Id, scenario:m21R30 }, { id:m21R32Id, scenario:m21R32 }, { id:m21R34Id, scenario:(language)=>orderFreshPatientChoices(m21R34(language)) }, { id:m21R35Id, scenario:(language)=>orderFreshPatientChoices(m21R35(language)) }, { id:m21R36Id, scenario:(language)=>orderFreshPatientChoices(m21R36(language)) }, { id:m21R37Id, scenario:(language)=>orderFreshPatientChoices(m21R37(language)) }, { id:m21R40Id, scenario:(language)=>orderFreshPatientChoices(m21R40(language)) }, { id:m21R43Id, scenario:(language)=>orderFreshPatientChoices(m21R43(language)) }],
  23: [{ id:m23SimulationId, scenario:m23Simulation }, { id:m23R19Id, scenario:m23R19 }, { id:m23R27Id, scenario:m23R27 }, { id:m23R29Id, scenario:m23R29 }, { id:m23R31Id, scenario:m23R31 }, { id:m23R33Id, scenario:(language)=>orderFreshPatientChoices(m23R33(language)) }, { id:m23R34Id, scenario:(language)=>orderFreshPatientChoices(m23R34(language)) }, { id:m23R36Id, scenario:(language)=>orderFreshPatientChoices(m23R36(language)) }, { id:m23R39Id, scenario:(language)=>orderFreshPatientChoices(m23R39(language)) }, { id:m23R40Id, scenario:(language)=>orderFreshPatientChoices(m23R40(language)) }, { id:m23R43Id, scenario:(language)=>orderFreshPatientChoices(m23R43(language)) }, { id:m23R44Id, scenario:(language)=>orderFreshPatientChoices(m23R44(language)) }, { id:m23R51Id, scenario:(language)=>orderFreshPatientChoices(m23R51(language)) }],
  24: [{ id:m24RecordedId, scenario:m24Recorded }, { id:m24R21Id, scenario:m24R21 }, { id:m24R27Id, scenario:m24R27 }, { id:m24R29Id, scenario:m24R29 }, { id:m24R31Id, scenario:m24R31 }, { id:m24R33Id, scenario:(language)=>orderFreshPatientChoices(m24R33(language)) }, { id:m24R34Id, scenario:(language)=>orderFreshPatientChoices(m24R34(language)) }, { id:m24R36Id, scenario:(language)=>orderFreshPatientChoices(m24R36(language)) }, { id:m24R37Id, scenario:(language)=>orderFreshPatientChoices(m24R37(language)) }, { id:m24R39Id, scenario:(language)=>orderFreshPatientChoices(m24R39(language)) }, { id:m24R40Id, scenario:(language)=>orderFreshPatientChoices(m24R40(language)) }, { id:m24R43Id, scenario:(language)=>orderFreshPatientChoices(m24R43(language)) }, { id:m24R44Id, scenario:(language)=>orderFreshPatientChoices(m24R44(language)) }, { id:m24R51Id, scenario:(language)=>orderFreshPatientChoices(m24R51(language)) }, { id:m24R52Id, scenario:(language)=>orderFreshPatientChoices(m24R52(language)) }, { id:m24R61Id, scenario:(language)=>orderFreshPatientChoices(m24R61(language)) }],
};

export function listVirtualPatientCases(moduleId: number, language: Language): {id:string; title:string; origin?: VirtualPatientProvenance["kind"]}[] {
  if (!seeds.some(item=>item.moduleId===moduleId)) return [];
  const titles = {RU:"Исходный случай",KZ:"Бастапқы жағдай",EN:"Original case"};
  const additions = (supplementalPatientCases[moduleId] ?? []).map(entry => {
    const scenario=entry.scenario(language);
    return { id:entry.id, title:scenario.title, ...(scenario.provenance ? {origin:scenario.provenance.kind} : {}) };
  });
  return [{id:defaultVirtualPatientId,title:titles[language]}, ...additions];
}

export function getVirtualPatientScenario(moduleId: number, language: Language, caseId = defaultVirtualPatientId): VirtualPatientScenario | null {
  if (caseId !== defaultVirtualPatientId) {
    const scenario=(supplementalPatientCases[moduleId] ?? []).find(entry => entry.id === caseId)?.scenario(language);
    return scenario ? withSimulationReferences(scenario,language) : null;
  }
  const seed = seeds.find((item) => item.moduleId === moduleId);
  if (!seed) return null;
  const authoredDecisions = caseDecisions[moduleId];
  if (!authoredDecisions || authoredDecisions.length !== 6) return null;
  const c = ui[language];
  const topic = topics.find((item) => item.id === moduleId);
  const moduleTitle = modules[language][moduleId - 1] ?? `${moduleId}`;
  const mechanism = moduleId === 1
    ? l("Распределение чувствительности и двигательная функция помогают локализовать поражение срединного нерва на уровне запястья.", "Sensory distribution and motor function help localize median-nerve involvement at the wrist.", "Сезімталдықтың таралуы мен қозғалтқыш қызметі ортаңғы жүйке зақымын білек деңгейінде локализациялауға көмектеседі.")[language]
    : topic!.mechanism[language];
  const interpretation = seed.conclusion[language];
  const observations = [seed.exam[language], seed.investigation[language], seed.exam[language], seed.investigation[language], seed.exam[language], seed.investigation[language]];
  const evidence = observations.map((observation, index) => `${evidenceLead[language][index][moduleId % 3]} ${observation}`);
  const finalResultLead = language === "RU" ? "После итоговой проверки:" : language === "KZ" ? "Қорытынды тексеруден кейін:" : "After the final verification:";
  const revealed = evidence.map((_, index) => index < 5 ? evidence[index + 1] : `${finalResultLead} ${seed.exam[language]}`);
  const consequences = consequenceCopy[language];
  const provenance = getLegacyClinicalProvenance(moduleId,language);
  return {
    ...(provenance ? {provenance} : {}),
    id: defaultVirtualPatientId,
    moduleId,
    title: `${c.title}: ${moduleTitle}`,
    patient: c.patient,
    profile: naturalProfile(seed.profile[language], language),
    visualProfile: patientVisualProfile(moduleId),
    opening: seed.opening[language],
    syntheticNote: c.synthetic,
    mechanismSummary: `${mechanism} ${interpretation}`,
    stages: c.stages.map((title, index) => {
      const correctDecision = authoredDecisions[index][language];
      const competingDecisionA = authoredDecisions[(index + 1) % 6][language];
      const competingDecisionB = authoredDecisions[(index + 3) % 6][language];
      const task = subjectTask(language, index, observations[index]);
      const mentorComment = subjectMentor(language, index, observations[index], interpretation, correctDecision);
      const candidates = [
        { text: correctDecision, response: `${consequences.correct} ${revealed[index]}`, feedback: `${consequences.correctFeedback} ${mentorComment}` },
        { text: competingDecisionA, response: `${consequences.weak} ${revealed[index]}`, feedback: `${consequences.weakFeedback} ${mentorComment}` },
        { text: competingDecisionB, response: `${consequences.conflict} ${revealed[index]}`, feedback: `${consequences.conflictFeedback} ${mentorComment}` },
      ] as const;
      const correctOption = (moduleId + index * 2) % 3;
      const order = correctOption === 0 ? [0, 1, 2] : correctOption === 1 ? [1, 0, 2] : [1, 2, 0];
      return {
        id: `vp-${moduleId}-stage-${index + 1}`,
        title,
        situation: stageNarrative[language][index],
        mentorPrompt: c.good[index],
        task,
        newData: evidence[index],
        mechanism,
        options: order.map((position) => ({
          id: `vp-${moduleId}-stage-${index + 1}-decision-${position + 1}`,
          ...candidates[position],
        })) as VirtualPatientStage["options"],
        correctOption,
      };
    }),
  };
}

export const virtualPatientModuleIds = seeds.map((seed) => seed.moduleId);
